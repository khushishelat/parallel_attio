import ensureCompanyAttributes from "../../attio/ensure-company-attributes.server"
import updateCompany from "../../attio/update-company.server"
import ensureParallelConnection from "../../utils/ensure-parallel-connection.server"
import {logError, logInfo} from "../../utils/logger"
import {buildCreateMonitorRequest, createMonitor} from "./api"
import type {Cadence} from "./schema"

interface CreateMonitorParams {
    companyRecordId: string
    companyName: string
    query: string
    cadence: Cadence
    webhookUrl: string
    createdBy: string
}

/**
 * Creates a monitor in Parallel and stores its ID on the company record
 */
export default async function createMonitorAndUpdateCompany(
    params: CreateMonitorParams
): Promise<{monitorId: string; status: string}> {
    const {companyRecordId, companyName, query, cadence, webhookUrl, createdBy} = params

    try {
        await ensureCompanyAttributes()

        const apiKey = await ensureParallelConnection()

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

        await updateCompany({
            recordId: companyRecordId,
            parallelMonitorId: response.monitor_id,
        })

        logInfo("Monitor created", {
            monitor_id: response.monitor_id,
            company_record_id: companyRecordId,
        })

        return {
            monitorId: response.monitor_id,
            status: response.status,
        }
    } catch (error) {
        logError("Monitor creation flow failed", {
            company_record_id: companyRecordId,
            error_msg: error instanceof Error ? error.message : String(error),
        })
        throw error
    }
}
