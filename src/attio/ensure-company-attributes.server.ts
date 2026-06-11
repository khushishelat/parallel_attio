import {ATTIO_API_TOKEN} from "attio/server"
import {logError, logInfo, logWarn} from "../utils/logger"

/**
 * Ensures required Company attributes exist in Attio
 * Creates them if missing (idempotent - ignores 409 conflicts)
 */
export default async function ensureCompanyAttributes(): Promise<void> {
    const attributes = [
        {
            api_slug: "pws_monitor_id",
            type: "text",
            title: "Parallel Monitor IDs",
            description: "Comma-separated list of active Parallel monitor IDs for this company",
            is_required: false,
            is_unique: false,
            is_multiselect: false,
            config: {},
        },
        {
            api_slug: "pws_monitor_status",
            type: "select",
            title: "Monitor Status",
            description: "Current status of the Parallel monitor",
            is_required: false,
            is_unique: false,
            is_multiselect: false,
            config: {
                options: [
                    {title: "none", color: "gray"},
                    {title: "active", color: "green"},
                    {title: "paused", color: "yellow"},
                    {title: "failed", color: "red"},
                ],
            },
        },
        {
            api_slug: "pws_last_news_check",
            type: "date",
            title: "Last News Check",
            description: "Last time the Parallel monitor checked for news",
            is_required: false,
            is_unique: false,
            is_multiselect: false,
            config: {},
        },
        {
            api_slug: "pws_news_updates",
            type: "text",
            title: "News Updates",
            description: "Markdown log of news updates from Parallel monitor",
            is_required: false,
            is_unique: false,
            is_multiselect: false,
            config: {},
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
                body: JSON.stringify({
                    data: attribute,
                }),
            })

            if (response.status === 409) {
                // Attribute already exists; check whether it is archived
                const checkResponse = await fetch(
                    `https://api.attio.com/v2/objects/companies/attributes/${attribute.api_slug}`,
                    {
                        headers: {
                            Authorization: `Bearer ${ATTIO_API_TOKEN}`,
                            "Content-Type": "application/json",
                        },
                    }
                )

                if (checkResponse.ok) {
                    const attrData = await checkResponse.json()
                    if (attrData.data?.is_archived) {
                        logWarn("Attribute is archived, unarchiving", {slug: attribute.api_slug})
                        const unarchiveResponse = await fetch(
                            `https://api.attio.com/v2/objects/companies/attributes/${attribute.api_slug}`,
                            {
                                method: "PATCH",
                                headers: {
                                    Authorization: `Bearer ${ATTIO_API_TOKEN}`,
                                    "Content-Type": "application/json",
                                },
                                body: JSON.stringify({
                                    data: {
                                        is_archived: false,
                                    },
                                }),
                            }
                        )

                        if (!unarchiveResponse.ok) {
                            logError("Failed to unarchive attribute", {slug: attribute.api_slug})
                        }
                    }
                }

                // If it's a select attribute, ensure options exist
                if (attribute.type === "select" && attribute.config?.options) {
                    await ensureSelectOptions(attribute.api_slug, attribute.config.options)
                }
                continue
            }

            if (!response.ok) {
                const errorBody = await response.json().catch(() => ({}))
                logError("Failed to create attribute", {
                    slug: attribute.api_slug,
                    status: response.status,
                    errorBody,
                })
                throw new Error(`HTTP ${response.status}: ${response.statusText}`)
            }

            logInfo("Created attribute", {slug: attribute.api_slug})

            // If it's a select attribute, create the options
            if (attribute.type === "select" && attribute.config?.options) {
                await ensureSelectOptions(attribute.api_slug, attribute.config.options)
            }
        } catch (error) {
            logError("Failed to create attribute", {
                slug: attribute.api_slug,
                error_msg: error instanceof Error ? error.message : String(error),
            })
        }
    }
}

/**
 * Ensures select options exist for a select attribute
 */
async function ensureSelectOptions(
    attributeSlug: string,
    options: Array<{title: string; color: string}>
): Promise<void> {
    for (const option of options) {
        try {
            const response = await fetch(
                `https://api.attio.com/v2/objects/companies/attributes/${attributeSlug}/options`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${ATTIO_API_TOKEN}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        data: {
                            title: option.title,
                        },
                    }),
                }
            )

            // 409 means the option already exists; other failures are
            // logged without throwing so remaining options still get created
            if (!response.ok && response.status !== 409) {
                const errorBody = await response.json().catch(() => ({}))
                logError("Failed to create select option", {
                    slug: attributeSlug,
                    option: option.title,
                    status: response.status,
                    errorBody,
                })
            }
        } catch (error) {
            logError("Failed to create select option", {
                slug: attributeSlug,
                option: option.title,
                error_msg: error instanceof Error ? error.message : String(error),
            })
        }
    }
}
