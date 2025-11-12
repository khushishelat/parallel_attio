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
    const values: Record<string, unknown> = {}

    if (params.parallelMonitorId !== undefined) {
        values.pws_monitor_id = {value: params.parallelMonitorId}
    }

    if (params.monitorStatus !== undefined) {
        values.pws_monitor_status = {option: params.monitorStatus}
    }

    if (params.lastNewsCheck !== undefined) {
        values.pws_last_news_check = {value: params.lastNewsCheck}
    }

    if (params.newsUpdates !== undefined) {
        values.pws_news_updates = {value: params.newsUpdates}
    }

    const requestBody = {
        data: {
            values,
        },
    }

    console.log("Updating company in Attio:", {
        recordId: params.recordId,
        values: values,
    })

    try {
        const response = await fetch(
            `https://api.attio.com/v2/objects/companies/records/${params.recordId}`,
            {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${ATTIO_API_TOKEN}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(requestBody),
            }
        )

        if (!response.ok) {
            let errorBody: unknown
            try {
                errorBody = await response.json()
            } catch {
                errorBody = {statusText: response.statusText}
            }

            console.error("❌ Attio API error:", {
                status: response.status,
                statusText: response.statusText,
                errorBody,
                requestBody,
            })

            throw new Error(
                `Failed to update company (${response.status}): ${JSON.stringify(errorBody)}`
            )
        }

        console.log("✓ Company updated successfully in Attio")
    } catch (error) {
        console.error("Failed to update company:", error)
        throw error
    }
}
