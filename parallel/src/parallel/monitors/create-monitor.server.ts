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
    const response = await parallelFetch<unknown>(
        "/v1alpha/monitors",
        {
            method: "POST",
            body: request,
        },
        apiKey
    )

    // Validate response with Zod
    return createMonitorResponseSchema.parse(response)
}
