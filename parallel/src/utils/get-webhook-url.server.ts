import {getWebhookUrl as getWebhookUrlFromSettings} from "./settings-helpers"

/**
 * Retrieves the webhook URL from workspace settings
 *
 * This URL is used when creating monitors in Parallel API.
 * It's set during the connection.added event when the webhook
 * handler is registered with Attio.
 *
 * @throws {Error} If webhook URL is not configured
 * @returns {Promise<string>} The webhook URL to send to Parallel
 */
export default async function getWebhookUrl(): Promise<string> {
    const webhookUrl = await getWebhookUrlFromSettings()

    if (!webhookUrl) {
        throw new Error(
            "Parallel webhook is not configured. Please remove and re-add your Parallel connection to register the webhook handler."
        )
    }

    return webhookUrl
}
