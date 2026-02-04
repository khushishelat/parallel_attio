import {z} from "zod"

/**
 * Zod schemas for Parallel API monitor endpoints
 */

// Monitor creation request
export const createMonitorRequestSchema = z.object({
    query: z.string().min(10).max(500),
    cadence: z.enum(["hourly", "daily", "weekly", "every_two_weeks"]),
    webhook: z.object({
        url: z.string().url(),
        event_types: z.array(
            z.enum([
                "monitor.event.detected",
                "monitor.execution.completed",
                "monitor.execution.failed",
            ])
        ),
    }),
    metadata: z.object({
        company_record_id: z.string(),
        company_name: z.string(),
        created_by: z.string(),
    }),
})

export type CreateMonitorRequest = z.infer<typeof createMonitorRequestSchema>

// Monitor creation response
export const createMonitorResponseSchema = z.object({
    monitor_id: z.string(),
    status: z.string(),
    created_at: z.string(),
})

export type CreateMonitorResponse = z.infer<typeof createMonitorResponseSchema>

// Event in event group
export const eventSchema = z.object({
    event_group_id: z.string(),
    output: z.string(),
    event_date: z.string(),
    source_urls: z.array(z.string()).optional().default([]),
})

export type Event = z.infer<typeof eventSchema>

// Event group response
export const eventGroupResponseSchema = z.object({
    events: z.array(eventSchema),
})

export type EventGroupResponse = z.infer<typeof eventGroupResponseSchema>
