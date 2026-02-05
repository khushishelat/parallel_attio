import {getWorkspaceConnection, getUserConnection} from "attio/server"
import {logError, logInfo} from "../../utils/logger"

interface UpdateMonitorParams {
    monitorId: string
    query?: string
    cadence?: "hourly" | "daily" | "weekly" | "every_two_weeks"
}

export default async function updateMonitor({
    monitorId,
    query,
    cadence,
}: UpdateMonitorParams): Promise<void> {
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
        throw new Error("Parallel API key not configured")
    }

    // Build request body with only provided fields
    const requestBody: {query?: string; cadence?: string} = {}
    if (query !== undefined) {
        requestBody.query = query
    }
    if (cadence !== undefined) {
        requestBody.cadence = cadence
    }

    try {
        const response = await fetch(`https://api.parallel.ai/v1alpha/monitors/${monitorId}`, {
            method: "PATCH",
            headers: {
                "x-api-key": apiKey,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(requestBody),
        })

        if (!response.ok) {
            const errorText = await response.text().catch(() => "Unknown error")
            logError("Failed to update monitor", {
                monitor_id: monitorId,
                status: response.status,
                error: errorText,
            })
            throw new Error(`Failed to update monitor: ${response.status} ${errorText}`)
        }

        logInfo("Monitor updated successfully", {
            monitor_id: monitorId,
            updated_fields: Object.keys(requestBody),
        })
    } catch (error) {
        logError("Error updating monitor", {
            monitor_id: monitorId,
            error_msg: error instanceof Error ? error.message : String(error),
        })
        throw error
    }
}
