import {ATTIO_API_TOKEN, getUserConnection, getWorkspaceConnection} from "attio/server"
import {attioCompanySchema, getTextValue} from "../../attio/schemas"
import updateCompany from "../../attio/update-company.server"
import {logError, logInfo, logWarn} from "../../utils/logger"

interface CancelResult {
    monitorId: string
    companyName: string
    companyRecordId: string
    status: "cancelled" | "failed" | "not_found"
    error?: string
}

/**
 * Cancels all monitors stored in Attio company records
 * Returns detailed results for each cancellation attempt
 */
export default async function cancelAllMonitors(): Promise<{
    results: CancelResult[]
    totalCancelled: number
    totalFailed: number
    totalNotFound: number
}> {
    logInfo("Starting bulk monitor cancellation")

    // Get API key
    let apiKey: string | undefined
    try {
        const workspaceConn = getWorkspaceConnection()
        apiKey = workspaceConn?.value
    } catch {
        // No workspace connection
    }

    if (!apiKey) {
        try {
            const userConn = getUserConnection()
            apiKey = userConn?.value
        } catch {
            // No user connection
        }
    }

    if (!apiKey) {
        throw new Error("Parallel API key not configured")
    }

    // Fetch all companies (we'll filter for monitor IDs in code)
    const companiesResponse = await fetch(
        "https://api.attio.com/v2/objects/companies/records/query",
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${ATTIO_API_TOKEN}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                limit: 500, // Get up to 500 companies
            }),
        }
    )

    if (!companiesResponse.ok) {
        throw new Error(`Failed to fetch companies: ${companiesResponse.statusText}`)
    }

    const companiesData = await companiesResponse.json()
    const companies = companiesData.data || []

    logInfo(`Found ${companies.length} total companies`)

    const results: CancelResult[] = []
    let companiesWithMonitors = 0

    // Process each company
    for (const companyData of companies) {
        try {
            const company = attioCompanySchema.parse(companyData)
            const companyName = getTextValue(company.values.name) || "Unknown"
            const monitorIdsValue = getTextValue(company.values.pws_monitor_id) || ""

            if (!monitorIdsValue) {
                // Skip companies without monitor IDs
                continue
            }

            companiesWithMonitors++

            // Parse comma-separated monitor IDs
            const monitorIds = monitorIdsValue
                .split(",")
                .map((id) => id.trim())
                .filter(Boolean)

            logInfo(`Processing ${monitorIds.length} monitors for company: ${companyName}`)

            // Cancel each monitor
            for (const monitorId of monitorIds) {
                const cancelResult = await cancelMonitor(monitorId, apiKey)

                results.push({
                    monitorId,
                    companyName,
                    companyRecordId: company.id.record_id,
                    status: cancelResult.status,
                    error: cancelResult.error,
                })

                // Small delay to avoid rate limiting
                await new Promise((resolve) => setTimeout(resolve, 100))
            }

            // Clear monitor IDs from company record
            try {
                await updateCompany({
                    recordId: company.id.record_id,
                    parallelMonitorId: "", // Clear the field
                    monitorStatus: "none",
                })
                logInfo(`Cleared monitor IDs from company: ${companyName}`)
            } catch (error) {
                logError("Failed to clear monitor IDs from company", {
                    companyName,
                    companyRecordId: company.id.record_id,
                    error_msg: error instanceof Error ? error.message : String(error),
                })
            }
        } catch (error) {
            logError("Failed to process company", {
                error_msg: error instanceof Error ? error.message : String(error),
            })
        }
    }

    const totalCancelled = results.filter((r) => r.status === "cancelled").length
    const totalFailed = results.filter((r) => r.status === "failed").length
    const totalNotFound = results.filter((r) => r.status === "not_found").length

    logInfo("Bulk monitor cancellation completed", {
        companiesWithMonitors,
        totalCancelled,
        totalFailed,
        totalNotFound,
    })

    return {
        results,
        totalCancelled,
        totalFailed,
        totalNotFound,
    }
}

/**
 * Cancels a single monitor via Parallel API
 */
async function cancelMonitor(
    monitorId: string,
    apiKey: string
): Promise<{status: "cancelled" | "failed" | "not_found"; error?: string}> {
    try {
        const response = await fetch(`https://api.parallel.ai/v1alpha/monitors/${monitorId}`, {
            method: "DELETE",
            headers: {
                "x-api-key": apiKey,
                "Content-Type": "application/json",
            },
        })

        if (response.status === 404) {
            logWarn("Monitor not found (may already be deleted)", {monitorId})
            return {status: "not_found"}
        }

        if (!response.ok) {
            const errorBody = await response.text().catch(() => "Unknown error")
            logError("Failed to cancel monitor", {
                monitorId,
                status: response.status,
                error: errorBody,
            })
            return {
                status: "failed",
                error: `HTTP ${response.status}: ${errorBody}`,
            }
        }

        logInfo("Monitor cancelled successfully", {monitorId})
        return {status: "cancelled"}
    } catch (error) {
        logError("Error cancelling monitor", {
            monitorId,
            error_msg: error instanceof Error ? error.message : String(error),
        })
        return {
            status: "failed",
            error: error instanceof Error ? error.message : String(error),
        }
    }
}
