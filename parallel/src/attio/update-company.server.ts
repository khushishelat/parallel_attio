import {ATTIO_API_TOKEN} from "attio/server"

interface UpdateCompanyParams {
    recordId: string
    parallelMonitorId?: string
    monitorStatus?: "none" | "active" | "paused" | "failed"
    lastNewsCheck?: string // ISO date string
    newsUpdates?: string
    monitorIds?: string[] // Will be stored as comma-separated values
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
        // For select attributes, pass the title directly as a string
        values.pws_monitor_status = params.monitorStatus
    }

    if (params.lastNewsCheck !== undefined) {
        values.pws_last_news_check = {value: params.lastNewsCheck}
    }

    if (params.newsUpdates !== undefined) {
        values.pws_news_updates = {value: params.newsUpdates}
    }

    if (params.monitorIds !== undefined) {
        // Store as comma-separated string in pws_monitor_id
        values.pws_monitor_id = {value: params.monitorIds.join(",")}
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

/**
 * Appends monitor IDs to a company's existing monitor IDs
 * Fetches current IDs, merges with new ones, and updates
 */
export async function appendMonitorIds({
    recordId,
    monitorIds,
}: {
    recordId: string
    monitorIds: string[]
}): Promise<void> {
    // Fetch current company to get existing monitor IDs
    const response = await fetch(`https://api.attio.com/v2/objects/companies/records/${recordId}`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${ATTIO_API_TOKEN}`,
            "Content-Type": "application/json",
        },
    })

    if (!response.ok) {
        throw new Error(`Failed to fetch company: ${response.statusText}`)
    }

    const companyData = await response.json()

    // Parse existing comma-separated monitor IDs from pws_monitor_id
    const existingMonitorIdsValue =
        companyData.data?.values?.pws_monitor_id?.find(
            (v: {active_until: string | null}) => v.active_until === null
        )?.value || ""

    const existingMonitorIds = existingMonitorIdsValue
        ? existingMonitorIdsValue
              .split(",")
              .map((id: string) => id.trim())
              .filter(Boolean)
        : []

    // Merge and deduplicate
    const allMonitorIds = [...new Set([...existingMonitorIds, ...monitorIds])]

    // Update with merged list
    await updateCompany({
        recordId,
        monitorIds: allMonitorIds,
    })

    console.log(`✓ Appended ${monitorIds.length} monitor IDs to company ${recordId}`)
}
