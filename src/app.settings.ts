import {Settings, type SettingsSchema} from "attio"

/**
 * Settings schema for the Parallel integration
 *
 * Stores webhook configuration for the Parallel monitor integration:
 * - parallel_webhook_handler_id: The webhook handler ID from createWebhookHandler()
 * - parallel_webhook_url: The webhook URL to send to Parallel API when creating monitors
 *
 * Note: Settings are accessed using experimental_getWorkspaceSetting and
 * experimental_setWorkspaceSetting APIs.
 */
export const settingsSchema = {
    workspace: {
        /**
         * The ID of the registered webhook handler
         * Set during connection.added event, used during connection.removed
         */
        parallel_webhook_handler_id: Settings.string(),

        /**
         * The webhook URL returned by createWebhookHandler()
         * This URL is sent to Parallel API when creating monitors
         */
        parallel_webhook_url: Settings.string(),
    },
} satisfies SettingsSchema

export default settingsSchema
