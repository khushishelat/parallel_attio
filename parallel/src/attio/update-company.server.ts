import {ATTIO_API_TOKEN} from "attio/server"

interface UpdateCompanyParams {
    recordId: string
    parallelMonitorId?: string
    monitorStatus?: "none" | "active" | "paused" | "failed"
    lastNewsCheck?: string // ISO date string
    newsUpdates?: string
}

/**
 * Updates a company record in Attio
 * Only updates fields that are provided
 */
export default async function updateCompany(params: UpdateCompanyParams): Promise<void> {
    const data: Record<string, unknown> = {}

    if (params.parallelMonitorId !== undefined) {
        data.parallel_monitor_id = params.parallelMonitorId
    }

    if (params.monitorStatus !== undefined) {
        data.monitor_status = params.monitorStatus
    }

    if (params.lastNewsCheck !== undefined) {
        data.last_news_check = params.lastNewsCheck
    }

    if (params.newsUpdates !== undefined) {
        data.news_updates = params.newsUpdates
    }

    const response = await fetch(
        `https://api.attio.com/v2/objects/companies/records/${params.recordId}`,
        {
            method: "PATCH",
            headers: {
                Authorization: `Bearer ${ATTIO_API_TOKEN}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({values: data}),
        }
    )

    if (!response.ok) {
        throw new Error(`Failed to update company: ${response.statusText}`)
    }
}
