import {getWorkspaceConnection, getUserConnection} from "attio/server"
import {appendMonitorIds} from "../../attio/update-company.server"
import getCompany from "../../attio/get-company.server"
import {getTextValue} from "../../attio/schemas"
import {logError, logInfo} from "../../utils/logger"
import createMonitor from "./create-monitor.server"

/**
 * Monitor template definitions
 */
/**
 * Builds company context string for Parallel monitors
 * Includes company name and domain to help Parallel identify the right company
 */
function buildCompanyContext(companyName: string, domain: string): string {
    if (domain) {
        return `Company: ${companyName} (${domain})\n\n`
    }
    return `Company: ${companyName}\n\n`
}

const MONITOR_TEMPLATES: Record<string, (companyName: string) => string> = {
    executive_leadership: (companyName: string) =>
        `Monitor for executive leadership changes at ${companyName}. Track appointments, departures, and role changes of C-suite executives and board members.`,
    product_announcements: (companyName: string) =>
        `Monitor for new product announcements and launches by ${companyName}. Track product releases, feature updates, and service launches.`,
    positive_mentions: (companyName: string) =>
        `Monitor for positive mentions of ${companyName} in media and social platforms. Track awards, recognition, positive reviews, and favorable coverage.`,
    negative_mentions: (companyName: string) =>
        `Monitor for negative mentions of ${companyName} in media and social platforms. Track controversies, complaints, negative reviews, and critical coverage.`,
    conferences_events: (companyName: string) =>
        `Monitor for conferences, events, and speaking engagements by ${companyName}. Track event participation, sponsorships, and presentations.`,
    office_openings: (companyName: string) =>
        `Monitor for new office openings and expansions by ${companyName}. Track new locations, facility announcements, and geographic expansion.`,
}

interface CreateBulkMonitorsParams {
    companyRecordIds: string[]
    selectedTemplates: string[]
    customQuery?: string
    cadence: "hourly" | "daily" | "weekly" | "every_two_weeks"
    webhookUrl: string
    createdBy: string
}

interface CreateBulkMonitorsResult {
    totalCreated: number
    results: Array<{
        companyRecordId: string
        companyName: string
        monitorIds: string[]
        errors?: string[]
    }>
}

/**
 * Creates multiple monitors across multiple companies
 */
export default async function createBulkMonitors(
    params: CreateBulkMonitorsParams
): Promise<CreateBulkMonitorsResult> {
    const {companyRecordIds, selectedTemplates, customQuery, cadence, webhookUrl, createdBy} =
        params

    // Get API key from workspace or user connection
    let workspaceConnection: {value?: string} | undefined
    try {
        workspaceConnection = getWorkspaceConnection()
    } catch {
        // No workspace connection
    }

    let userConnection: {value?: string} | undefined
    try {
        userConnection = getUserConnection()
    } catch {
        // No user connection
    }

    const apiKey = workspaceConnection?.value || userConnection?.value

    if (!apiKey) {
        throw new Error("Parallel API key not configured")
    }

    const results: CreateBulkMonitorsResult["results"] = []
    let totalCreated = 0

    // Process each company
    for (const companyRecordId of companyRecordIds) {
        const companyResult = {
            companyRecordId,
            companyName: "",
            monitorIds: [] as string[],
            errors: [] as string[],
        }

        try {
            // Fetch company details
            const company = await getCompany(companyRecordId)
            const companyName = getTextValue(company.values.name) || "Unknown Company"
            companyResult.companyName = companyName

            // Extract company domains
            const domains =
                company.values.domains
                    ?.filter((d) => d.active_until === null)
                    .map((d) => d.domain)
                    .filter(Boolean) || []
            const primaryDomain = domains[0] || ""

            // Build company context for Parallel
            const companyContext = buildCompanyContext(companyName, primaryDomain)

            logInfo("Creating monitors for company", {
                companyRecordId,
                companyName,
                domain: primaryDomain,
                templateCount: selectedTemplates.length,
                hasCustomQuery: !!customQuery,
            })

            // Create monitors for each selected template
            for (const templateKey of selectedTemplates) {
                const templateFunc = MONITOR_TEMPLATES[templateKey]
                if (!templateFunc) {
                    companyResult.errors.push(`Unknown template: ${templateKey}`)
                    continue
                }

                try {
                    const templateQuery = templateFunc(companyName)
                    const query = companyContext + templateQuery
                    const response = await createMonitor(
                        {
                            query,
                            cadence,
                            webhook: {
                                url: webhookUrl,
                                event_types: [
                                    "monitor.event.detected",
                                    "monitor.execution.completed",
                                    "monitor.execution.failed",
                                ],
                            },
                            metadata: {
                                company_record_id: companyRecordId,
                                company_name: companyName,
                                created_by: createdBy,
                            },
                        },
                        apiKey
                    )

                    companyResult.monitorIds.push(response.monitor_id)
                    totalCreated++

                    logInfo("Monitor created from template", {
                        companyRecordId,
                        templateKey,
                        monitorId: response.monitor_id,
                    })
                } catch (error) {
                    const errorMsg = `Failed to create ${templateKey} monitor: ${error instanceof Error ? error.message : String(error)}`
                    companyResult.errors.push(errorMsg)
                    logError("Failed to create monitor from template", {
                        companyRecordId,
                        templateKey,
                        error_msg: error instanceof Error ? error.message : String(error),
                    })
                }
            }

            // Create custom query monitor if provided
            if (customQuery && customQuery.trim().length > 0) {
                try {
                    const query = companyContext + customQuery
                    const response = await createMonitor(
                        {
                            query,
                            cadence,
                            webhook: {
                                url: webhookUrl,
                                event_types: [
                                    "monitor.event.detected",
                                    "monitor.execution.completed",
                                    "monitor.execution.failed",
                                ],
                            },
                            metadata: {
                                company_record_id: companyRecordId,
                                company_name: companyName,
                                created_by: createdBy,
                            },
                        },
                        apiKey
                    )

                    companyResult.monitorIds.push(response.monitor_id)
                    totalCreated++

                    logInfo("Monitor created from custom query", {
                        companyRecordId,
                        monitorId: response.monitor_id,
                    })
                } catch (error) {
                    const errorMsg = `Failed to create custom monitor: ${error instanceof Error ? error.message : String(error)}`
                    companyResult.errors.push(errorMsg)
                    logError("Failed to create monitor from custom query", {
                        companyRecordId,
                        error_msg: error instanceof Error ? error.message : String(error),
                    })
                }
            }

            // Update company record with all new monitor IDs
            if (companyResult.monitorIds.length > 0) {
                try {
                    await appendMonitorIds({
                        recordId: companyRecordId,
                        monitorIds: companyResult.monitorIds,
                    })

                    logInfo("Updated company with monitor IDs", {
                        companyRecordId,
                        monitorCount: companyResult.monitorIds.length,
                    })
                } catch (error) {
                    const errorMsg = `Failed to update company with monitor IDs: ${error instanceof Error ? error.message : String(error)}`
                    companyResult.errors.push(errorMsg)
                    logError("Failed to update company with monitor IDs", {
                        companyRecordId,
                        error_msg: error instanceof Error ? error.message : String(error),
                    })
                }
            }
        } catch (error) {
            const errorMsg = `Failed to process company: ${error instanceof Error ? error.message : String(error)}`
            companyResult.errors.push(errorMsg)
            logError("Failed to process company", {
                companyRecordId,
                error_msg: error instanceof Error ? error.message : String(error),
            })
        }

        results.push(companyResult)
    }

    logInfo("Bulk monitor creation completed", {
        totalCompanies: companyRecordIds.length,
        totalCreated,
        totalErrors: results.reduce((sum, r) => sum + (r.errors?.length || 0), 0),
    })

    return {
        totalCreated,
        results,
    }
}
