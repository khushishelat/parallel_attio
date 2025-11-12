import {ATTIO_API_TOKEN} from "attio/server"
import {type AttioCompany, attioCompanySchema} from "./schemas"

/**
 * Finds a company record by Parallel monitor ID
 */
export default async function findCompanyByMonitor(
    monitorId: string
): Promise<AttioCompany | null> {
    const response = await fetch("https://api.attio.com/v2/objects/companies/records/query", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${ATTIO_API_TOKEN}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            filters: [
                {
                    attribute: "parallel_monitor_id",
                    equals: monitorId,
                },
            ],
            limit: 1,
        }),
    })

    if (!response.ok) {
        throw new Error(`Failed to find company: ${response.statusText}`)
    }

    const json = await response.json()

    if (!json.data || json.data.length === 0) {
        return null
    }

    return attioCompanySchema.parse(json.data[0])
}
