import {ATTIO_API_TOKEN} from "attio/server"
import {logError, logInfo} from "../utils/logger"

/**
 * Ensures required Company attributes exist in Attio
 * Creates them if missing (idempotent - ignores 409 conflicts)
 */
export default async function ensureCompanyAttributes(): Promise<void> {
    const attributes = [
        {
            slug: "parallel_monitor_id",
            type: "text",
            title: "Parallel Monitor ID",
            description: "The ID of the active Parallel monitor for this company",
            is_multiselect: false,
        },
        {
            slug: "monitor_status",
            type: "select",
            title: "Monitor Status",
            description: "Current status of the Parallel monitor",
            is_multiselect: false,
            options: [
                {title: "none", color: "gray"},
                {title: "active", color: "green"},
                {title: "paused", color: "yellow"},
                {title: "failed", color: "red"},
            ],
        },
        {
            slug: "last_news_check",
            type: "date",
            title: "Last News Check",
            description: "Last time the Parallel monitor checked for news",
            is_multiselect: false,
        },
        {
            slug: "news_updates",
            type: "text",
            title: "News Updates",
            description: "Markdown log of news updates from Parallel monitor",
            is_multiselect: false,
            is_writable: true,
        },
    ]

    for (const attribute of attributes) {
        try {
            const response = await fetch("https://api.attio.com/v2/objects/companies/attributes", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${ATTIO_API_TOKEN}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(attribute),
            })

            if (response.status === 409) {
                // Attribute already exists
                logInfo(`Attribute already exists: ${attribute.slug}`)
                continue
            }

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`)
            }

            logInfo(`Created attribute: ${attribute.slug}`)
        } catch (error) {
            // Log other errors but don't throw
            logError(`Failed to create attribute: ${attribute.slug}`, {
                error_msg: error instanceof Error ? error.message : String(error),
            })
        }
    }
}
