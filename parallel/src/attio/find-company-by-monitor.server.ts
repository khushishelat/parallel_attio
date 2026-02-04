import {ATTIO_API_TOKEN} from "attio/server"
import {type AttioCompany, attioCompanySchema, getTextValue} from "./schemas"

/**
 * Finds a company record by Parallel monitor ID
 * Fetches all companies and searches through monitor IDs manually
 */
export default async function findCompanyByMonitor(
    monitorId: string
): Promise<AttioCompany | null> {
    // Fetch ALL companies (up to 500) - filters don't seem to work reliably for custom attributes
    const response = await fetch("https://api.attio.com/v2/objects/companies/records/query", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${ATTIO_API_TOKEN}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            limit: 500,
        }),
    })

    if (!response.ok) {
        throw new Error(`Failed to find company: ${response.statusText}`)
    }

    const json = await response.json()

    if (!json.data || json.data.length === 0) {
        return null
    }

    // Search through all companies manually
    for (const companyData of json.data) {
        try {
            const company = attioCompanySchema.parse(companyData)
            const monitorIdsValue = getTextValue(company.values.pws_monitor_id) || ""

            if (!monitorIdsValue) {
                continue
            }

            // Parse comma-separated monitor IDs
            const monitorIds = monitorIdsValue
                .split(",")
                .map((id) => id.trim())
                .filter(Boolean)

            // Check if this company has the monitor ID we're looking for
            if (monitorIds.includes(monitorId)) {
                return company
            }
        } catch (error) {
            // Skip companies that don't parse correctly
            continue
        }
    }

    return null
}
