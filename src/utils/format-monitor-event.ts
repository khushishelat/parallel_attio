import {eventOutputText, eventSourceUrls, type MonitorEvent} from "../parallel/monitors/schema"

/**
 * Formats a monitor event into a structured Markdown block.
 * Used for both the company note and the News Updates attribute,
 * which carry identical content per execution.
 */
export function formatMonitorEvent(event: MonitorEvent, detectionTimeISO: string): string {
    const urls = eventSourceUrls(event.output)
    const sources = urls.length > 0 ? urls.map((u) => `- ${u}`).join("\n") : "- none provided"

    return [
        `### Event Date: ${event.event_date || "unknown"}`,
        "",
        eventOutputText(event.output),
        "",
        "Sources:",
        sources,
        "",
        `Detected: ${detectionTimeISO}`,
        `EventID: ${event.event_id}`,
    ].join("\n")
}

/**
 * Formats all new events from one execution into a single Markdown document.
 */
export function formatEventGroup(events: MonitorEvent[], detectionTimeISO: string): string {
    return events.map((event) => formatMonitorEvent(event, detectionTimeISO)).join("\n\n---\n\n")
}

/**
 * Checks if an event ID already exists in the news updates
 * Used for deduplication across webhook retries
 */
export function dedupeExists(current: string | null | undefined, eventId: string): boolean {
    if (!current) return false
    return current.includes(`EventID: ${eventId}`)
}
