import {parallelFetch} from "../parallel-client"
import {type EventGroupResponse, eventGroupResponseSchema} from "./schema"

export type {EventGroupResponse} from "./schema"

/**
 * Fetches a specific event group from a monitor
 * Includes retry logic for transient 5xx errors
 */
export default async function getEventGroup(
    monitorId: string,
    eventGroupId: string,
    apiKey: string
): Promise<EventGroupResponse> {
    const maxRetries = 1
    let lastError: Error | undefined

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            const response = await parallelFetch<unknown>(
                `/v1alpha/monitors/${monitorId}/event_groups/${eventGroupId}`,
                {method: "GET"},
                apiKey
            )

            // Validate response with Zod
            return eventGroupResponseSchema.parse(response)
        } catch (error) {
            lastError = error instanceof Error ? error : new Error(String(error))

            // Only retry on 5xx errors
            if (
                error &&
                typeof error === "object" &&
                "status" in error &&
                typeof error.status === "number" &&
                error.status >= 500 &&
                error.status < 600 &&
                attempt < maxRetries
            ) {
                // Wait 250-500ms with jitter before retry
                const delay = 250 + Math.random() * 250
                await new Promise((resolve) => setTimeout(resolve, delay))
                continue
            }

            // Don't retry on other errors
            throw error
        }
    }

    throw lastError || new Error("Failed to fetch event group")
}
