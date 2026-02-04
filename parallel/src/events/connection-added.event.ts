import type {Connection} from "attio/server"
import {createWebhookHandler} from "attio/server"
import ensureCompanyAttributes from "../attio/ensure-company-attributes.server"
import {logError, logInfo} from "../utils/logger"
import {setWebhookHandlerId, setWebhookUrl} from "../utils/settings-helpers"

/**
 * Handles the connection.added event
 *
 * When a Parallel connection is added, this handler:
 * 1. Registers a webhook handler with Attio
 * 2. Stores the webhook ID and URL in workspace settings
 *
 * If this function throws, the connection will not be saved.
 */
export default async function connectionAdded({
    connection: _connection,
}: {
    connection: Connection
}): Promise<void> {
    try {
        logInfo("Connection added event triggered", {
            action: "register_webhook",
        })

        // Ensure company attributes exist (including pws_monitor_ids)
        await ensureCompanyAttributes()

        // Create webhook handler for Parallel monitor events
        const webhook = await createWebhookHandler({
            fileName: "parallel-monitor-events", // WITHOUT .webhook.ts suffix
        })

        logInfo("Webhook handler created successfully", {
            webhook_id: webhook.id,
            webhook_url: webhook.url,
            action: "webhook_created",
        })

        // Store webhook details in workspace settings
        // These are used later when creating monitors
        await setWebhookHandlerId(webhook.id)
        await setWebhookUrl(webhook.url)

        logInfo("Webhook configuration stored in workspace settings", {
            webhook_id: webhook.id,
            action: "settings_updated",
        })

        console.log(`✓ Parallel webhook registered successfully: ${webhook.url}`)
    } catch (error) {
        logError("Failed to register webhook handler during connection setup", {
            error_msg: error instanceof Error ? error.message : String(error),
            action: "webhook_registration_failed",
        })

        console.error("❌ Webhook registration failed:", error)

        // Throwing here will prevent the connection from being saved
        // This ensures the app cannot be used without proper webhook setup
        throw new Error("Failed to register webhook handler. Please contact support or try again.")
    }
}
