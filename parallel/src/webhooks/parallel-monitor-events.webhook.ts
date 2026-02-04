import {getWorkspaceConnection, getUserConnection} from "attio/server"
import {z} from "zod"
import createNote from "../attio/create-note.server"
import findCompanyByMonitor from "../attio/find-company-by-monitor.server"
import {getTextValue} from "../attio/schemas"
import updateCompany from "../attio/update-company.server"
import getEventGroup, {type EventGroupResponse} from "../parallel/monitors/get-event-group.server"
import {dedupeExists, formatMonitorEvent, prependEventBlock} from "../utils/format-monitor-event"
import {logError, logInfo, logWarn} from "../utils/logger"

/**
 * Webhook payload schemas
 */
const webhookEventSchema = z.object({
    event_group_id: z.string().optional(),
})

const webhookMetadataSchema = z.object({
    company_record_id: z.string(),
    company_name: z.string(),
    created_by: z.string(),
})

const webhookErrorSchema = z.object({
    message: z.string(),
    code: z.string().optional(),
})

const webhookDataSchema = z.object({
    monitor_id: z.string(),
    event: webhookEventSchema.optional().nullable(),
    error: webhookErrorSchema.optional().nullable(),
    metadata: webhookMetadataSchema,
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
 * Handles incoming webhooks from Parallel monitoring service
 * Required: Must be exported as default function for Attio webhook handlers
 */
export default async function (request: Request): Promise<Response> {
    const receivedAt = new Date().toISOString()

    try {
        // Parse request body
        const rawBody = await request.text()
        let payload: WebhookPayload

        try {
            payload = webhookPayloadSchema.parse(JSON.parse(rawBody))
        } catch (error) {
            logError("Invalid webhook payload", {
                error_msg: error instanceof Error ? error.message : String(error),
            })

            // Return 200 to prevent retries on invalid payload
            return new Response(
                JSON.stringify({
                    message: "Invalid payload",
                    received_at: receivedAt,
                }),
                {
                    status: 200,
                    headers: {"Content-Type": "application/json"},
                }
            )
        }

        logInfo("Webhook received", {
            event_type: payload.type,
            monitor_id: payload.data.monitor_id,
            company_record_id: payload.data.metadata.company_record_id,
        })

        // Handle based on event type
        switch (payload.type) {
            case "monitor.event.detected":
                await handleEventDetected(payload)
                break

            case "monitor.execution.failed":
                await handleExecutionFailed(payload)
                break

            case "monitor.execution.completed":
                // Just log for now
                logInfo("Monitor execution completed", {
                    monitor_id: payload.data.monitor_id,
                })
                break

            default:
                logInfo("Unknown webhook type", {
                    event_type: payload.type,
                })
        }

        return new Response(
            JSON.stringify({
                message: "Webhook processed",
                received_at: receivedAt,
            }),
            {
                status: 200,
                headers: {"Content-Type": "application/json"},
            }
        )
    } catch (error) {
        logError("Webhook processing error", {
            error_msg: error instanceof Error ? error.message : String(error),
        })

        // Still return 200 to prevent retries
        return new Response(
            JSON.stringify({
                message: "Internal error",
                received_at: receivedAt,
            }),
            {
                status: 200,
                headers: {"Content-Type": "application/json"},
            }
        )
    }
}

/**
 * Handles monitor.event.detected webhook
 */
async function handleEventDetected(payload: WebhookPayload): Promise<void> {
    if (!payload.data.event) {
        logWarn("No event data in monitor.event.detected webhook")
        return
    }

    if (!payload.data.event.event_group_id) {
        logWarn("No event_group_id in monitor.event.detected webhook", {
            monitor_id: payload.data.monitor_id,
        })
        return
    }

    const {monitor_id} = payload.data
    const {event_group_id} = payload.data.event
    const {company_record_id} = payload.data.metadata

    try {
        // Get API key from workspace or user connection
        let workspaceConnection: {value?: string} | undefined
        try {
            workspaceConnection = getWorkspaceConnection()
        } catch {
            // No workspace connection
        }

        let userConnection: {value?: string} | undefined
        try {
            userConnection = getUserConnection()
        } catch {
            // No user connection
        }

        const apiKey = workspaceConnection?.value || userConnection?.value || ""

        if (!apiKey) {
            logError("Parallel API key not configured")
            return
        }

        // Fetch event group
        let eventGroup: EventGroupResponse
        try {
            eventGroup = await getEventGroup(monitor_id, event_group_id, apiKey)
        } catch (error) {
            if (error && typeof error === "object" && "status" in error && error.status === 404) {
                logWarn("Event group not found", {
                    monitor_id,
                    event_group_id,
                })
                return
            }
            throw error
        }

        if (!eventGroup.events || eventGroup.events.length === 0) {
            logWarn("No events in event group", {
                monitor_id,
                event_group_id,
            })
            return
        }

        // Find company by monitor ID
        const company = await findCompanyByMonitor(monitor_id)
        if (!company) {
            logWarn("Company not found for monitor", {
                monitor_id,
                company_record_id,
            })
            return
        }

        // Get current news updates
        const currentNews = getTextValue(company.values.pws_news_updates)

        // Process each event in the group
        for (const event of eventGroup.events) {
            // Check for duplicates
            if (dedupeExists(currentNews, event.event_group_id)) {
                logInfo("Event already processed (dedupe)", {
                    event_group_id: event.event_group_id,
                })
                continue
            }

            // Format event block
            const eventBlock = formatMonitorEvent(event, payload.timestamp)

            // Prepend to news updates
            const updatedNews = prependEventBlock(currentNews, eventBlock)

            // Update company record
            await updateCompany({
                recordId: company.id.record_id,
                newsUpdates: updatedNews,
                lastNewsCheck: new Date().toISOString().split("T")[0], // YYYY-MM-DD
            })

            // Create Note on company record
            try {
                await createNote({
                    recordId: company.id.record_id,
                    title: `[Monitor Event] ${event.event_group_id}`,
                    content: formatNoteContent(event, payload.timestamp),
                })

                logInfo("Note created for event", {
                    event_group_id: event.event_group_id,
                    company_record_id: company.id.record_id,
                })
            } catch (error) {
                logError("Failed to create note for event", {
                    event_group_id: event.event_group_id,
                    company_record_id: company.id.record_id,
                    error_msg: error instanceof Error ? error.message : String(error),
                })
                // Don't fail the whole webhook if note creation fails
            }

            logInfo("Event processed and added to company", {
                event_group_id: event.event_group_id,
                company_record_id: company.id.record_id,
            })
        }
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
function formatNoteContent(event: EventGroupResponse["events"][0], timestamp: string): string {
    const date = event.event_date || "Date not available"
    const description = event.output || "No description available"
    const sources =
        event.source_urls && event.source_urls.length > 0
            ? event.source_urls.map((s: string) => `- ${s}`).join("\n")
            : "- No sources available"

    return `${date}

${description}

Sources:
${sources}

Detected: ${timestamp}
Event Group ID: ${event.event_group_id}`
}

/**
 * Handles monitor.execution.failed webhook
 */
async function handleExecutionFailed(payload: WebhookPayload): Promise<void> {
    const {monitor_id} = payload.data
    const {company_record_id} = payload.data.metadata
    const errorMessage = payload.data.error?.message || "Unknown error"

    try {
        // Find company by monitor ID
        const company = await findCompanyByMonitor(monitor_id)
        if (!company) {
            logWarn("Company not found for failed monitor", {
                monitor_id,
                company_record_id,
            })
            return
        }

        // Update status to failed
        await updateCompany({
            recordId: company.id.record_id,
            monitorStatus: "failed",
        })

        logInfo("Monitor status updated to failed", {
            monitor_id,
            company_record_id,
            error_msg: errorMessage,
        })
    } catch (error) {
        logError("Failed to process execution.failed webhook", {
            monitor_id,
            company_record_id,
            error_msg: error instanceof Error ? error.message : String(error),
        })
    }
}
