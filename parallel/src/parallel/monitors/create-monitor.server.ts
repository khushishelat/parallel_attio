import {parallelFetch} from "../parallel-client"
import {
    type CreateMonitorRequest,
    type CreateMonitorResponse,
    createMonitorResponseSchema,
} from "./schema"

/**
 * Creates a new monitor in Parallel
 * Returns the monitor ID, status, and creation timestamp
 */
export default async function createMonitor(
    request: CreateMonitorRequest,
    apiKey: string
): Promise<CreateMonitorResponse> {
    console.log("Calling Parallel API to create monitor:", {
        query: request.query,
        cadence: request.cadence,
        webhook_url: request.webhook.url,
        metadata: request.metadata,
    })

    try {
        const response = await parallelFetch<unknown>(
            "/v1alpha/monitors",
            {
                method: "POST",
                body: request,
            },
            apiKey
        )

        console.log("Raw response from Parallel API:", response)

        // Validate response with Zod
        const validated = createMonitorResponseSchema.parse(response)
        console.log("✓ Response validated successfully")

        return validated
    } catch (error) {
        console.error("Failed to create monitor in Parallel:", {
            error: error instanceof Error ? error.message : String(error),
            request,
        })
        throw error
    }
}
