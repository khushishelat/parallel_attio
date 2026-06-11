import {getUserConnection, getWorkspaceConnection} from "attio/server"

/**
 * Ensures there's a Parallel API key connection (workspace or user)
 * Returns the API key if valid, throws error otherwise
 */
export default async function ensureParallelConnection(): Promise<string> {
    // Try workspace connection first (available to all users)
    try {
        const workspaceConnection = getWorkspaceConnection()
        if (workspaceConnection?.value) {
            return workspaceConnection.value
        }
    } catch (_error) {
        // No workspace connection, try user connection
    }

    // Fall back to user connection
    try {
        const userConnection = getUserConnection()
        if (userConnection?.value) {
            return userConnection.value
        }
    } catch (_error) {
        // No user connection either
    }

    throw new Error(
        "Parallel API key not configured. Please add a workspace or user connection in Attio app settings."
    )
}
