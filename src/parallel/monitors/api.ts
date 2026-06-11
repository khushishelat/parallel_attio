import {parallelFetch} from "../parallel-client"
import {ParallelApiError} from "../parallel-error"
import {
    CADENCE_TO_FREQUENCY,
    type Cadence,
    type CreateMonitorRequest,
    type MonitorEvent,
    type MonitorMetadata,
    type MonitorResponse,
    monitorEventSchema,
    monitorEventsResponseSchema,
    monitorResponseSchema,
    WEBHOOK_EVENT_TYPES,
} from "./schema"

/**
 * Typed operations against the GA Monitor API (/v1/monitors).
 * All functions take the API key explicitly; callers resolve it via
 * ensureParallelConnection().
 */

const MONITORS_PATH = "/v1/monitors"

export interface MonitorParams {
    query: string
    cadence: Cadence
    webhookUrl: string
    metadata: MonitorMetadata
}

export function buildCreateMonitorRequest(params: MonitorParams): CreateMonitorRequest {
    return {
        type: "event_stream",
        frequency: CADENCE_TO_FREQUENCY[params.cadence],
        processor: "base",
        settings: {query: params.query},
        webhook: {
            url: params.webhookUrl,
            event_types: [...WEBHOOK_EVENT_TYPES],
        },
        metadata: params.metadata,
    }
}

export async function createMonitor(
    request: CreateMonitorRequest,
    apiKey: string
): Promise<MonitorResponse> {
    const response = await parallelFetch<unknown>(
        MONITORS_PATH,
        {method: "POST", body: request},
        apiKey
    )
    return monitorResponseSchema.parse(response)
}

export async function updateMonitor(
    monitorId: string,
    updates: {query?: string; cadence?: Cadence},
    apiKey: string
): Promise<MonitorResponse> {
    const body: Record<string, unknown> = {}
    if (updates.cadence !== undefined) {
        body.frequency = CADENCE_TO_FREQUENCY[updates.cadence]
    }
    if (updates.query !== undefined) {
        body.type = "event_stream"
        body.settings = {query: updates.query}
    }

    const response = await parallelFetch<unknown>(
        `${MONITORS_PATH}/${monitorId}/update`,
        {method: "POST", body},
        apiKey
    )
    return monitorResponseSchema.parse(response)
}

export type CancelStatus = "cancelled" | "not_found" | "failed"

export async function cancelMonitor(
    monitorId: string,
    apiKey: string
): Promise<{status: CancelStatus; error?: string}> {
    try {
        await parallelFetch<unknown>(
            `${MONITORS_PATH}/${monitorId}/cancel`,
            {method: "POST"},
            apiKey
        )
        return {status: "cancelled"}
    } catch (error) {
        if (error instanceof ParallelApiError && error.status === 404) {
            return {status: "not_found"}
        }
        return {
            status: "failed",
            error: error instanceof Error ? error.message : String(error),
        }
    }
}

/**
 * Fetches the event_stream events for a single execution (event group).
 * Retries once on transient 5xx errors.
 */
export async function getEventGroupEvents(
    monitorId: string,
    eventGroupId: string,
    apiKey: string
): Promise<MonitorEvent[]> {
    const maxRetries = 1

    for (let attempt = 0; ; attempt++) {
        try {
            const response = await parallelFetch<unknown>(
                `${MONITORS_PATH}/${monitorId}/events?event_group_id=${encodeURIComponent(eventGroupId)}`,
                {method: "GET"},
                apiKey
            )

            const {events} = monitorEventsResponseSchema.parse(response)
            return events
                .filter(
                    (e): e is Record<string, unknown> =>
                        typeof e === "object" &&
                        e !== null &&
                        (e as Record<string, unknown>).event_type === "event_stream"
                )
                .map((e) => monitorEventSchema.parse(e))
        } catch (error) {
            const isRetryable =
                error instanceof ParallelApiError && error.status >= 500 && error.status < 600
            if (!isRetryable || attempt >= maxRetries) {
                throw error
            }
            // Wait 250-500ms with jitter before retry
            const delay = 250 + Math.random() * 250
            await new Promise((resolve) => setTimeout(resolve, delay))
        }
    }
}
