import type {Connection} from "attio/server"
import {deleteWebhookHandler} from "attio/server"
import {logError, logInfo, logWarn} from "../utils/logger"
import {
    clearWebhookHandlerId,
    clearWebhookUrl,
    getWebhookHandlerId,
} from "../utils/settings-helpers"

/**
 * Handles the connection.removed event
 *
 * When a Parallel connection is removed, this handler:
 * 1. Deletes the webhook handler from Attio
 * 2. Clears webhook configuration from workspace settings
 *
 * Note: This function should NOT throw errors, as we want the
 * connection removal to succeed even if cleanup fails.
 */
export default async function connectionRemoved({
    connection: _connection,
}: {
    connection: Connection
}): Promise<void> {
    try {
        logInfo("Connection removed event triggered", {
            action: "cleanup_webhook",
        })

        // Get stored webhook handler ID
        const webhookId = await getWebhookHandlerId()

        if (webhookId) {
            try {
                // Delete the webhook handler
                await deleteWebhookHandler(webhookId)

                logInfo("Webhook handler deleted successfully", {
                    webhook_id: webhookId,
                    action: "webhook_deleted",
                })

                console.log(`✓ Webhook handler deleted: ${webhookId}`)
            } catch (error) {
                logWarn("Failed to delete webhook handler (may already be deleted)", {
                    webhook_id: webhookId,
                    error_msg: error instanceof Error ? error.message : String(error),
                    action: "webhook_deletion_failed",
                })

                console.warn(`⚠️  Could not delete webhook handler ${webhookId}:`, error)
            }
        } else {
            logInfo("No webhook handler ID found in settings", {
                action: "cleanup_skipped",
            })
        }

        // Clear workspace settings (always do this, even if deletion failed)
        await clearWebhookHandlerId()
        await clearWebhookUrl()

        logInfo("Workspace settings cleared", {
            action: "settings_cleared",
        })

        console.log("✓ Parallel webhook configuration cleared")
    } catch (error) {
        logError("Error during connection removal cleanup", {
            error_msg: error instanceof Error ? error.message : String(error),
            action: "cleanup_error",
        })

        console.error("❌ Cleanup error (non-fatal):", error)

        // DO NOT throw - we want connection removal to succeed
        // even if our cleanup fails
    }
}
