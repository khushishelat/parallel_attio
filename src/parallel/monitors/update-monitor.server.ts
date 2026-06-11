import ensureParallelConnection from "../../utils/ensure-parallel-connection.server"
import {logError, logInfo} from "../../utils/logger"
import {updateMonitor as updateMonitorApi} from "./api"
import type {Cadence} from "./schema"

interface UpdateMonitorParams {
    monitorId: string
    query?: string
    cadence?: Cadence
}

export default async function updateMonitor({
    monitorId,
    query,
    cadence,
}: UpdateMonitorParams): Promise<void> {
    const apiKey = await ensureParallelConnection()

    try {
        await updateMonitorApi(monitorId, {query, cadence}, apiKey)
        logInfo("Monitor updated successfully", {monitor_id: monitorId})
    } catch (error) {
        logError("Failed to update monitor", {
            monitor_id: monitorId,
            error_msg: error instanceof Error ? error.message : String(error),
        })
        throw error
    }
}
