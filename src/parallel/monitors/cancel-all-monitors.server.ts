import {ATTIO_API_TOKEN} from "attio/server"
import {attioCompanySchema, getTextValue} from "../../attio/schemas"
import updateCompany from "../../attio/update-company.server"
import ensureParallelConnection from "../../utils/ensure-parallel-connection.server"
import {logError, logInfo} from "../../utils/logger"
import {type CancelStatus, cancelMonitor} from "./api"

interface CancelResult {
    monitorId: string
    companyName: string
    companyRecordId: string
    status: CancelStatus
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

    const apiKey = await ensureParallelConnection()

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

    for (const companyData of companies) {
        try {
            const company = attioCompanySchema.parse(companyData)
            const companyName = getTextValue(company.values.name) || "Unknown"
            const monitorIdsValue = getTextValue(company.values.pws_monitor_id) || ""

            if (!monitorIdsValue) {
                continue
            }

            companiesWithMonitors++

            const monitorIds = monitorIdsValue
                .split(",")
                .map((id) => id.trim())
                .filter(Boolean)

            logInfo(`Processing ${monitorIds.length} monitors for company: ${companyName}`)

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
