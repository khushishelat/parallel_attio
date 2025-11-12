import ensureCompanyAttributes from "../../attio/ensure-company-attributes.server"
import updateCompany from "../../attio/update-company.server"
import ensureParallelConnection from "../../utils/ensure-parallel-connection.server"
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
    console.log("=== Starting Monitor Creation Flow ===", {
        companyRecordId,
        query: request.query,
        cadence: request.cadence,
    })

    try {
        // Ensure attributes exist
        console.log("Step 1: Ensuring company attributes exist...")
        await ensureCompanyAttributes()
        console.log("✓ Company attributes ready")

        // Get API key from connection
        console.log("Step 2: Getting Parallel API key from connection...")
        const apiKey = await ensureParallelConnection()
        console.log("✓ API key retrieved")

        // Create monitor in Parallel
        console.log("Step 3: Creating monitor in Parallel API...")
        const response = await createMonitor(request, apiKey)
        console.log("✓ Monitor created successfully:", {
            monitor_id: response.monitor_id,
            status: response.status,
        })

            // Update company record in Attio
            console.log("Step 4: Updating company record in Attio...")
            await updateCompany({
                recordId: companyRecordId,
                parallelMonitorId: response.monitor_id,
                monitorStatus: "active",
            })
            console.log("✓ Company record updated with monitor info")

        console.log("=== Monitor Creation Flow Complete ===", {
            monitorId: response.monitor_id,
            status: response.status,
        })

        return {
            monitorId: response.monitor_id,
            status: response.status,
        }
    } catch (error) {
        console.error("❌ Monitor creation flow failed:", {
            error: error instanceof Error ? error.message : String(error),
            companyRecordId,
        })
        throw error
    }
}
