import getCompany from "../../attio/get-company.server"
import {getTextValue} from "../../attio/schemas"
import {appendMonitorIds} from "../../attio/update-company.server"
import ensureParallelConnection from "../../utils/ensure-parallel-connection.server"
import {logError, logInfo} from "../../utils/logger"
import {buildCreateMonitorRequest, createMonitor} from "./api"
import type {Cadence} from "./schema"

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
    cadence: Cadence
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

    const apiKey = await ensureParallelConnection()

    const results: CreateBulkMonitorsResult["results"] = []
    let totalCreated = 0

    for (const companyRecordId of companyRecordIds) {
        const companyResult = {
            companyRecordId,
            companyName: "",
            monitorIds: [] as string[],
            errors: [] as string[],
        }

        try {
            const company = await getCompany(companyRecordId)
            const companyName = getTextValue(company.values.name) || "Unknown Company"
            companyResult.companyName = companyName

            const domains =
                company.values.domains
                    ?.filter((d) => d.active_until === null)
                    .map((d) => d.domain)
                    .filter(Boolean) || []
            const companyContext = buildCompanyContext(companyName, domains[0] || "")

            logInfo("Creating monitors for company", {
                companyRecordId,
                companyName,
                templateCount: selectedTemplates.length,
                hasCustomQuery: !!customQuery,
            })

            // One monitor per selected template, plus an optional custom query
            const queries: Array<{label: string; query: string}> = []
            for (const templateKey of selectedTemplates) {
                const templateFunc = MONITOR_TEMPLATES[templateKey]
                if (!templateFunc) {
                    companyResult.errors.push(`Unknown template: ${templateKey}`)
                    continue
                }
                queries.push({
                    label: templateKey,
                    query: companyContext + templateFunc(companyName),
                })
            }
            if (customQuery && customQuery.trim().length > 0) {
                queries.push({label: "custom", query: companyContext + customQuery})
            }

            for (const {label, query} of queries) {
                try {
                    const response = await createMonitor(
                        buildCreateMonitorRequest({
                            query,
                            cadence,
                            webhookUrl,
                            metadata: {
                                record_id: companyRecordId,
                                company_name: companyName,
                                created_by: createdBy,
                            },
                        }),
                        apiKey
                    )

                    companyResult.monitorIds.push(response.monitor_id)
                    totalCreated++

                    logInfo("Monitor created", {
                        companyRecordId,
                        template: label,
                        monitorId: response.monitor_id,
                    })
                } catch (error) {
                    const errorMsg = `Failed to create ${label} monitor: ${error instanceof Error ? error.message : String(error)}`
                    companyResult.errors.push(errorMsg)
                    logError("Failed to create monitor", {
                        companyRecordId,
                        template: label,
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
