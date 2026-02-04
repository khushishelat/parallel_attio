import {ATTIO_API_TOKEN} from "attio/server"
import {type AttioCompany, attioCompanySchema} from "./schemas"

/**
 * Finds a company record by Parallel monitor ID
 * Searches within comma-separated monitor IDs in pws_monitor_id
 */
export default async function findCompanyByMonitor(
    monitorId: string
): Promise<AttioCompany | null> {
    // Search for the monitor ID within the comma-separated list
    // Using contains operator to find the ID anywhere in the string
    const response = await fetch("https://api.attio.com/v2/objects/companies/records/query", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${ATTIO_API_TOKEN}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            filters: [
                {
                    attribute: "pws_monitor_id",
                    contains: monitorId,
                },
            ],
            limit: 100, // Get more results to filter manually for exact match
        }),
    })

    if (!response.ok) {
        throw new Error(`Failed to find company: ${response.statusText}`)
    }

    const json = await response.json()

    if (!json.data || json.data.length === 0) {
        return null
    }

    // Filter results to ensure exact match (not substring match)
    // This prevents "mon_123" from matching "mon_1234"
    for (const company of json.data) {
        const monitorIdsValue =
            company.values?.pws_monitor_id?.find(
                (v: {active_until: string | null}) => v.active_until === null
            )?.value || ""

        const monitorIds = monitorIdsValue
            .split(",")
            .map((id: string) => id.trim())
            .filter(Boolean)

        if (monitorIds.includes(monitorId)) {
            return attioCompanySchema.parse(company)
        }
    }

    return null
}
