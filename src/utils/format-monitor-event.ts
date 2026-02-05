import type {Event} from "../parallel/monitors/schema"

/**
 * Formats a monitor event into a structured Markdown block
 */
export function formatMonitorEvent(event: Event, detectionTimeISO: string): string {
    const sources =
        event.source_urls && event.source_urls.length > 0
            ? event.source_urls.map((u) => `- ${u}`).join("\n")
            : "- none provided"

    return [
        `### Event Date: ${event.event_date}`,
        `Detected: ${detectionTimeISO}`,
        `EventGroupID: ${event.event_group_id}`,
        "",
        event.output.trim(),
        "",
        "Sources:",
        sources,
        "",
        "---",
        "",
    ].join("\n")
}

/**
 * Checks if an event group ID already exists in the news updates
 * Used for deduplication
 */
export function dedupeExists(current: string | null | undefined, eventGroupId: string): boolean {
    if (!current) return false
    return current.includes(`EventGroupID: ${eventGroupId}`)
}

/**
 * Prepends a new event block to existing news updates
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
