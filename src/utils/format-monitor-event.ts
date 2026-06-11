import {eventOutputText, eventSourceUrls, type MonitorEvent} from "../parallel/monitors/schema"

/**
 * Formats a monitor event into a structured Markdown block
 */
export function formatMonitorEvent(event: MonitorEvent, detectionTimeISO: string): string {
    const urls = eventSourceUrls(event.output)
    const sources = urls.length > 0 ? urls.map((u) => `- ${u}`).join("\n") : "- none provided"

    return [
        `### Event Date: ${event.event_date || "unknown"}`,
        `Detected: ${detectionTimeISO}`,
        `EventID: ${event.event_id}`,
        "",
        eventOutputText(event.output),
        "",
        "Sources:",
        sources,
        "",
        "---",
        "",
    ].join("\n")
}

/**
 * Checks if an event ID already exists in the news updates
 * Used for deduplication across webhook retries
 */
export function dedupeExists(current: string | null | undefined, eventId: string): boolean {
    if (!current) return false
    return current.includes(`EventID: ${eventId}`)
}

/**
 * Prepends new event blocks to existing news updates
 * Handles truncation if content exceeds ~200KB
 */
export function prependEventBlock(
    existingNews: string | null | undefined,
    newBlock: string
): string {
    const MAX_SIZE = 200 * 1024 // 200KB
    const combined = newBlock + (existingNews || "")

    if (combined.length <= MAX_SIZE) {
        return combined
    }

    // Truncate to MAX_SIZE and add a note
    const truncated = combined.substring(0, MAX_SIZE)
    return `${truncated}\n\n[... truncated; oldest entries archived elsewhere ]\n`
}
