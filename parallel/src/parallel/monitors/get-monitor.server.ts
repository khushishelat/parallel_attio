import {getWorkspaceConnection, getUserConnection} from "attio/server"
import {z} from "zod"

const monitorSchema = z.object({
    id: z.string(),
    query: z.string().optional(),
    cadence: z.enum(["hourly", "daily", "weekly", "every_two_weeks"]).optional(),
    status: z.string().optional(),
    webhook: z
        .object({
            url: z.string(),
            event_types: z.array(z.string()),
        })
        .optional(),
    metadata: z.record(z.unknown()).optional(),
})

export type Monitor = z.infer<typeof monitorSchema>

export default async function getMonitor(monitorId: string): Promise<Monitor> {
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
        throw new Error("Parallel API key not configured")
    }

    const response = await fetch(`https://api.parallel.ai/v1alpha/monitors/${monitorId}`, {
        method: "GET",
        headers: {
            "x-api-key": apiKey,
            "Content-Type": "application/json",
        },
    })

    if (!response.ok) {
        const errorText = await response.text().catch(() => "Unknown error")
        throw new Error(`Failed to fetch monitor: ${response.status} ${errorText}`)
    }

    const data = await response.json()
    return monitorSchema.parse(data)
}
