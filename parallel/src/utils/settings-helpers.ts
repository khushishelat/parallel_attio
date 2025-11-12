import {
	experimental_getWorkspaceSetting,
	experimental_setWorkspaceSetting,
} from "attio/server"

/**
 * Helper functions for accessing workspace settings
 *
 * These wrappers provide a clean interface for reading and writing
 * webhook configuration stored in workspace settings.
 */

export async function getWebhookHandlerId(): Promise<string | null> {
	return await experimental_getWorkspaceSetting("parallel_webhook_handler_id")
}

export async function setWebhookHandlerId(id: string): Promise<void> {
	await experimental_setWorkspaceSetting("parallel_webhook_handler_id", id)
}

export async function clearWebhookHandlerId(): Promise<void> {
	await experimental_setWorkspaceSetting("parallel_webhook_handler_id", null)
}

export async function getWebhookUrl(): Promise<string | null> {
	return await experimental_getWorkspaceSetting("parallel_webhook_url")
}

export async function setWebhookUrl(url: string): Promise<void> {
	await experimental_setWorkspaceSetting("parallel_webhook_url", url)
}

export async function clearWebhookUrl(): Promise<void> {
	await experimental_setWorkspaceSetting("parallel_webhook_url", null)
}
