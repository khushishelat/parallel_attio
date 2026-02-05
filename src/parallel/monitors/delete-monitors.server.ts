import {getWorkspaceConnection, getUserConnection} from "attio/server"
import getCompany from "../../attio/get-company.server"
import {getTextValue} from "../../attio/schemas"
import updateCompany from "../../attio/update-company.server"
import {logError, logInfo} from "../../utils/logger"

interface DeleteMonitorsParams {
    companyRecordId: string
    monitorIds: string[]
}

interface DeleteMonitorsResult {
    success: boolean
    deletedCount: number
    message?: string
}

export default async function deleteMonitors({
    companyRecordId,
    monitorIds,
}: DeleteMonitorsParams): Promise<DeleteMonitorsResult> {
    try {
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

        const apiKey = workspaceConnection?.value || userConnection?.value || ""

        if (!apiKey) {
            return {
                success: false,
                deletedCount: 0,
                message: "Parallel API key not configured",
            }
        }

        // Delete each monitor via Parallel API
        let deletedCount = 0
        const failedDeletes: string[] = []

        for (const monitorId of monitorIds) {
            try {
                const response = await fetch(
                    `https://api.parallel.ai/v1alpha/monitors/${monitorId}`,
                    {
                        method: "DELETE",
                        headers: {
                            "x-api-key": apiKey,
                            "Content-Type": "application/json",
                        },
                    }
                )

                if (response.ok) {
                    deletedCount++
                    logInfo("Monitor deleted", {monitor_id: monitorId})
                } else {
                    failedDeletes.push(monitorId)
                    logError("Failed to delete monitor", {
                        monitor_id: monitorId,
                        status: response.status,
                    })
                }
            } catch (error) {
                failedDeletes.push(monitorId)
                logError("Error deleting monitor", {
                    monitor_id: monitorId,
                    error_msg: error instanceof Error ? error.message : String(error),
                })
            }
        }

        // Fetch current company data
        const company = await getCompany(companyRecordId)
        const currentMonitorIdsValue = getTextValue(company.values.pws_monitor_id) || ""

        // Parse current monitor IDs
        const currentMonitorIds = currentMonitorIdsValue
            .split(",")
            .map((id) => id.trim())
            .filter(Boolean)

        // Remove deleted monitors from the list
        const updatedMonitorIds = currentMonitorIds.filter((id) => !monitorIds.includes(id))

        // Update company record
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

        return {
            success: true,
            deletedCount,
        }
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
