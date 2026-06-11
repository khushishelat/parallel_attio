import {z} from "zod"

/**
 * Zod schemas for the Parallel Monitor API (GA, /v1/monitors)
 * https://docs.parallel.ai/monitor-api/monitor-quickstart
 */

// UI cadence choices mapped to GA `frequency` values ('<number><unit>')
export const CADENCES = ["hourly", "daily", "weekly", "every_two_weeks"] as const
export type Cadence = (typeof CADENCES)[number]

export const CADENCE_TO_FREQUENCY: Record<Cadence, string> = {
    hourly: "1h",
    daily: "1d",
    weekly: "7d",
    every_two_weeks: "14d",
}

export const WEBHOOK_EVENT_TYPES = [
    "monitor.event.detected",
    "monitor.execution.completed",
    "monitor.execution.failed",
] as const

const monitorWebhookSchema = z.object({
    url: z.string().url(),
    event_types: z.array(z.enum(WEBHOOK_EVENT_TYPES)),
})

// Metadata keys are limited to 16 chars and values to 512 chars by the API
export const monitorMetadataSchema = z.object({
    record_id: z.string(),
    company_name: z.string().max(512),
    created_by: z.string().max(512),
})

export type MonitorMetadata = z.infer<typeof monitorMetadataSchema>

export const createMonitorRequestSchema = z.object({
    type: z.literal("event_stream"),
    frequency: z.string(),
    processor: z.enum(["lite", "base"]),
    settings: z.object({
        query: z.string().min(10),
    }),
    webhook: monitorWebhookSchema,
    metadata: monitorMetadataSchema,
})

export type CreateMonitorRequest = z.infer<typeof createMonitorRequestSchema>

export const monitorResponseSchema = z.object({
    monitor_id: z.string(),
    type: z.string(),
    status: z.enum(["active", "cancelled"]),
    frequency: z.string(),
    processor: z.string(),
    settings: z
        .object({
            query: z.string().optional(),
        })
        .optional(),
    metadata: z.record(z.string()).nullable().optional(),
    created_at: z.string(),
    last_run_at: z.string().nullable().optional(),
})

export type MonitorResponse = z.infer<typeof monitorResponseSchema>

// Citations and reasoning supporting an output field (Research Basis)
const citationSchema = z.object({
    url: z.string().optional(),
    title: z.string().nullable().optional(),
    excerpts: z.array(z.string()).nullable().optional(),
})

const fieldBasisSchema = z.object({
    field: z.string(),
    citations: z.array(citationSchema).default([]),
    reasoning: z.string().nullable().optional(),
    confidence: z.string().nullable().optional(),
})

// Text or JSON output describing a detected change
export const eventOutputSchema = z.discriminatedUnion("type", [
    z.object({
        type: z.literal("text"),
        content: z.string(),
        basis: z.array(fieldBasisSchema).default([]),
    }),
    z.object({
        type: z.literal("json"),
        content: z.unknown(),
        basis: z.array(fieldBasisSchema).default([]),
    }),
])

export type EventOutput = z.infer<typeof eventOutputSchema>

// Event from an event_stream monitor
export const monitorEventSchema = z.object({
    event_id: z.string(),
    event_group_id: z.string(),
    event_date: z.string().nullable(),
    event_type: z.literal("event_stream").default("event_stream"),
    output: eventOutputSchema,
})

export type MonitorEvent = z.infer<typeof monitorEventSchema>

// GET /v1/monitors/{id}/events response. Events of other types (completion,
// error, snapshot) are tolerated and filtered out by the API client.
export const monitorEventsResponseSchema = z.object({
    events: z.array(z.unknown()),
    next_cursor: z.string().nullable().optional(),
})

/** Plain-text rendering of an event output (JSON content is pretty-printed). */
export function eventOutputText(output: EventOutput): string {
    if (output.type === "text") {
        return output.content.trim()
    }
    return JSON.stringify(output.content, null, 2)
}

/** Deduplicated source URLs from the output's basis citations. */
export function eventSourceUrls(output: EventOutput): string[] {
    const urls = output.basis.flatMap((b) => b.citations.map((c) => c.url)).filter(Boolean)
    return [...new Set(urls)] as string[]
}
