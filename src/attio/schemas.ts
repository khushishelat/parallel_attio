import {z} from "zod"

/**
 * Zod schemas for Attio API responses
 */

const actorSchema = z.object({
    type: z.string().nullable(),
    id: z.string().nullable(),
})

const attributeValueSchema = z.object({
    active_from: z.string(),
    active_until: z.string().nullable(),
    created_by_actor: actorSchema,
    attribute_type: z.string(),
})

const textAttributeSchema = attributeValueSchema.extend({
    value: z.string(),
})

const selectAttributeSchema = attributeValueSchema.extend({
    option: z.object({
        id: z.string(),
        title: z.string(),
    }),
})

const dateAttributeSchema = attributeValueSchema.extend({
    value: z.string(), // ISO date string
})

export const attioCompanySchema = z.object({
    id: z.object({
        workspace_id: z.string(),
        object_id: z.string(),
        record_id: z.string(),
    }),
    created_at: z.string(),
    values: z.object({
        name: z.array(textAttributeSchema),
        domains: z
            .array(
                attributeValueSchema.extend({
                    domain: z.string(),
                    root_domain: z.string(),
                })
            )
            .optional(),
        pws_monitor_id: z.array(textAttributeSchema).optional(),
        pws_monitor_status: z.any().optional(), // Skip validation for corrupted legacy data
        pws_last_news_check: z.array(dateAttributeSchema).optional(),
        pws_news_updates: z.array(textAttributeSchema).optional(),
    }),
})

export type AttioCompany = z.infer<typeof attioCompanySchema>

// Helper to get the first active value from an attribute array
export function getActiveValue<T extends {active_until: string | null}>(
    values: T[] | undefined
): T | undefined {
    return values?.find((v) => v.active_until === null)
}

// Helper to get text value
export function getTextValue(
    values: z.infer<typeof textAttributeSchema>[] | undefined
): string | null {
    const active = getActiveValue(values)
    return active?.value ?? null
}

// Helper to get select value
export function getSelectValue(
    values: z.infer<typeof selectAttributeSchema>[] | undefined
): string | null {
    const active = getActiveValue(values)
    return active?.option?.title ?? null
}

// Helper to get date value
export function getDateValue(
    values: z.infer<typeof dateAttributeSchema>[] | undefined
): string | null {
    const active = getActiveValue(values)
    return active?.value ?? null
}

// Helper to parse comma-separated monitor IDs from pws_monitor_id
export function getMonitorIds(values: z.infer<typeof textAttributeSchema>[] | undefined): string[] {
    const value = getTextValue(values)
    if (!value) return []
    return value
        .split(",")
        .map((id) => id.trim())
        .filter(Boolean)
}
