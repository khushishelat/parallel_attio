import {z} from "zod"
import createNote from "../attio/create-note.server"
import getCompany from "../attio/get-company.server"
import {type AttioCompany, getTextValue} from "../attio/schemas"
import updateCompany from "../attio/update-company.server"
import {getEventGroupEvents} from "../parallel/monitors/api"
import {eventOutputText, eventSourceUrls, type MonitorEvent} from "../parallel/monitors/schema"
import ensureParallelConnection from "../utils/ensure-parallel-connection.server"
import {dedupeExists, formatMonitorEvent, prependEventBlock} from "../utils/format-monitor-event"
import {logError, logInfo, logWarn} from "../utils/logger"

/**
 * Webhook payload schemas
 * https://docs.parallel.ai/monitor-api/monitor-webhooks
 */
const webhookEventSchema = z.object({
    event_group_id: z.string().optional(),
})

const webhookErrorSchema = z.object({
    message: z.string(),
    code: z.string().optional(),
})

const webhookDataSchema = z.object({
    monitor_id: z.string(),
    event: z.unknown().optional().nullable(),
    error: webhookErrorSchema.optional().nullable(),
    // Metadata is echoed back from monitor creation; treat it as loosely
    // typed so payloads from monitors created elsewhere don't fail parsing.
    metadata: z.record(z.string()).optional().nullable(),
})

const webhookPayloadSchema = z.object({
    type: z.enum([
        "monitor.event.detected",
        "monitor.execution.completed",
        "monitor.execution.failed",
    ]),
    timestamp: z.string(),
    data: webhookDataSchema,
})

type WebhookPayload = z.infer<typeof webhookPayloadSchema>

/**
 * Resolves the Attio company record ID from monitor metadata.
 * Accepts the current `record_id` key and the legacy `company_record_id`
 * key used by monitors created before the GA migration.
 */
function getCompanyRecordId(payload: WebhookPayload): string | undefined {
    const metadata = payload.data.metadata
    return metadata?.record_id || metadata?.company_record_id || undefined
}

/**
 * Handles incoming webhooks from Parallel monitoring service
 * Required: Must be exported as default function for Attio webhook handlers
 */
export default async function (request: Request): Promise<Response> {
    const receivedAt = new Date().toISOString()

    const respond = (message: string) =>
        new Response(JSON.stringify({message, received_at: receivedAt}), {
            status: 200, // Always 200 to prevent retry storms
            headers: {"Content-Type": "application/json"},
        })

    try {
        const rawBody = await request.text()
        let payload: WebhookPayload

        try {
            payload = webhookPayloadSchema.parse(JSON.parse(rawBody))
        } catch (error) {
            logError("Invalid webhook payload", {
                error_msg: error instanceof Error ? error.message : String(error),
            })
            return respond("Invalid payload")
        }

        logInfo("Webhook received", {
            event_type: payload.type,
            monitor_id: payload.data.monitor_id,
            company_record_id: getCompanyRecordId(payload),
        })

        switch (payload.type) {
            case "monitor.event.detected":
                await handleEventDetected(payload)
                break

            case "monitor.execution.failed":
                logWarn("Monitor execution failed", {
                    monitor_id: payload.data.monitor_id,
                    company_record_id: getCompanyRecordId(payload),
                    error_msg: payload.data.error?.message || "Unknown error",
                })
                break

            case "monitor.execution.completed":
                logInfo("Monitor execution completed (no new events)", {
                    monitor_id: payload.data.monitor_id,
                })
                break
        }

        return respond("Webhook processed")
    } catch (error) {
        logError("Webhook processing error", {
            error_msg: error instanceof Error ? error.message : String(error),
        })
        return respond("Internal error")
    }
}

/**
 * Handles monitor.event.detected: fetches the execution's events from the
 * Monitor API, dedupes against previously recorded events, and writes all
 * new events to the company record in a single update plus one note.
 */
async function handleEventDetected(payload: WebhookPayload): Promise<void> {
    const {monitor_id} = payload.data
    const eventParse = webhookEventSchema.safeParse(payload.data.event)
    const event_group_id = eventParse.success ? eventParse.data.event_group_id : undefined

    if (!event_group_id) {
        logWarn("No event_group_id in monitor.event.detected webhook", {monitor_id})
        return
    }

    const company_record_id = getCompanyRecordId(payload)
    if (!company_record_id) {
        logWarn("No company record ID in webhook metadata", {monitor_id, event_group_id})
        return
    }

    try {
        const apiKey = await ensureParallelConnection()

        let events: MonitorEvent[]
        try {
            events = await getEventGroupEvents(monitor_id, event_group_id, apiKey)
        } catch (error) {
            if (error && typeof error === "object" && "status" in error && error.status === 404) {
                logWarn("Event group not found", {monitor_id, event_group_id})
                return
            }
            throw error
        }

        if (events.length === 0) {
            logWarn("No events in event group", {monitor_id, event_group_id})
            return
        }

        let company: AttioCompany
        try {
            company = await getCompany(company_record_id)
        } catch (error) {
            logError("Failed to fetch company", {
                company_record_id,
                monitor_id,
                error_msg: error instanceof Error ? error.message : String(error),
            })
            return
        }

        // Dedupe against already-recorded events, then write everything once
        const currentNews = getTextValue(company.values.pws_news_updates)
        const newEvents = events.filter((event) => {
            if (dedupeExists(currentNews, event.event_id)) {
                logInfo("Event already processed (dedupe)", {event_id: event.event_id})
                return false
            }
            return true
        })

        if (newEvents.length === 0) {
            return
        }

        const combinedBlock = newEvents
            .map((event) => formatMonitorEvent(event, payload.timestamp))
            .join("")

        await updateCompany({
            recordId: company.id.record_id,
            newsUpdates: prependEventBlock(currentNews, combinedBlock),
            lastNewsCheck: new Date().toISOString().split("T")[0], // YYYY-MM-DD
        })

        try {
            await createNote({
                recordId: company.id.record_id,
                title: `[Monitor Event] ${event_group_id}`,
                content: newEvents
                    .map((event) => formatNoteContent(event, payload.timestamp))
                    .join("\n\n---\n\n"),
            })
        } catch (error) {
            // Don't fail the whole webhook if note creation fails
            logError("Failed to create note for events", {
                event_group_id,
                company_record_id: company.id.record_id,
                error_msg: error instanceof Error ? error.message : String(error),
            })
        }

        logInfo("Events processed and added to company", {
            event_group_id,
            company_record_id: company.id.record_id,
            event_count: newEvents.length,
        })
    } catch (error) {
        logError("Failed to process event.detected webhook", {
            monitor_id,
            event_group_id,
            company_record_id,
            error_msg: error instanceof Error ? error.message : String(error),
        })
    }
}

/**
 * Formats event data into Note content
 */
function formatNoteContent(event: MonitorEvent, timestamp: string): string {
    const urls = eventSourceUrls(event.output)
    const sources =
        urls.length > 0 ? urls.map((u) => `- ${u}`).join("\n") : "- No sources available"

    return `${event.event_date || "Date not available"}

${eventOutputText(event.output)}

Sources:
${sources}

Detected: ${timestamp}
Event ID: ${event.event_id}`
}
