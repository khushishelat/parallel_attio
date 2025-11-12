import ensureCompanyAttributes from "../../attio/ensure-company-attributes.server"
import updateCompany from "../../attio/update-company.server"
import ensureParallelConnection from "../../utils/ensure-parallel-connection.server"
import {logInfo} from "../../utils/logger"
import type {CreateMonitorRequest} from "./schema"
import createMonitor from "./create-monitor.server"

/**
 * Server function that creates a monitor and updates the company record
 * This handles the API key retrieval from user connection
 */
export default async function createMonitorAndUpdateCompany(
    request: CreateMonitorRequest,
    companyRecordId: string
): Promise<{monitorId: string; status: string}> {
    // Ensure attributes exist
    await ensureCompanyAttributes()

    // Get API key from user connection
    const apiKey = await ensureParallelConnection()

    // Create monitor
    logInfo("Creating monitor", {
        company_record_id: companyRecordId,
        action: "create_monitor",
    })

    const response = await createMonitor(request, apiKey)

    logInfo("Monitor created successfully", {
        monitor_id: response.monitor_id,
        company_record_id: companyRecordId,
    })

    // Update company record
    await updateCompany({
        recordId: companyRecordId,
        parallelMonitorId: response.monitor_id,
        monitorStatus: "active",
    })

    logInfo("Company record updated with monitor info", {
        monitor_id: response.monitor_id,
        company_record_id: companyRecordId,
    })

    return {
        monitorId: response.monitor_id,
        status: response.status,
    }
}
