import getCompany from "../../attio/get-company.server"
import {getTextValue} from "../../attio/schemas"
import updateCompany from "../../attio/update-company.server"
import ensureParallelConnection from "../../utils/ensure-parallel-connection.server"
import {logError, logInfo} from "../../utils/logger"
import {cancelMonitor} from "./api"

interface DeleteMonitorsParams {
    companyRecordId: string
    monitorIds: string[]
}

interface DeleteMonitorsResult {
    success: boolean
    deletedCount: number
    message?: string
}

/**
 * Cancels the given monitors in Parallel and removes them from the company record.
 * Monitors that are already gone (404) count as deleted.
 */
export default async function deleteMonitors({
    companyRecordId,
    monitorIds,
}: DeleteMonitorsParams): Promise<DeleteMonitorsResult> {
    try {
        const apiKey = await ensureParallelConnection()

        let deletedCount = 0
        const failedDeletes: string[] = []

        for (const monitorId of monitorIds) {
            const result = await cancelMonitor(monitorId, apiKey)
            if (result.status === "failed") {
                failedDeletes.push(monitorId)
                logError("Failed to cancel monitor", {
                    monitor_id: monitorId,
                    error_msg: result.error,
                })
            } else {
                deletedCount++
                logInfo("Monitor cancelled", {monitor_id: monitorId, status: result.status})
            }
        }

        // Remove cancelled monitors from the company record
        const company = await getCompany(companyRecordId)
        const currentMonitorIds = (getTextValue(company.values.pws_monitor_id) || "")
            .split(",")
            .map((id) => id.trim())
            .filter(Boolean)
        const updatedMonitorIds = currentMonitorIds.filter((id) => !monitorIds.includes(id))

        await updateCompany({
            recordId: companyRecordId,
            monitorIds: updatedMonitorIds,
        })

        logInfo("Company monitor IDs updated after deletion", {
            company_record_id: companyRecordId,
            deleted_count: deletedCount,
            remaining_monitors: updatedMonitorIds.length,
        })

        if (failedDeletes.length > 0) {
            return {
                success: false,
                deletedCount,
                message: `Deleted ${deletedCount} monitors, but ${failedDeletes.length} failed.`,
            }
        }

        return {success: true, deletedCount}
    } catch (error) {
        logError("Failed to delete monitors", {
            error_msg: error instanceof Error ? error.message : String(error),
        })

        return {
            success: false,
            deletedCount: 0,
            message: error instanceof Error ? error.message : "Unknown error",
        }
    }
}
