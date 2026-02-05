import {ATTIO_API_TOKEN} from "attio/server"
import {type AttioCompany, attioCompanySchema} from "./schemas"

/**
 * Fetches a company record by ID from Attio
 */
export default async function getCompany(recordId: string): Promise<AttioCompany> {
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

    const json = await response.json()
    return attioCompanySchema.parse(json.data)
}
