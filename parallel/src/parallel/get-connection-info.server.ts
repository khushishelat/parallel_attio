import {getWorkspaceConnection, getUserConnection} from "attio/server"
import testConnection from "./test-connection.server"

interface ConnectionInfo {
    hasConnection: boolean
    hasValue: boolean
    keyPreview: string
    keyLength: number
    connectionType: "workspace" | "user" | "none"
    testResult: {
        success: boolean
        message: string
        hasConnection: boolean
        apiKeyPresent: boolean
        apiTestPassed?: boolean
    }
}

/**
 * Gets detailed connection information for debugging
 * Returns sanitized API key preview (first 8 and last 4 chars)
 * Checks both workspace and user connections
 */
export default async function getConnectionInfo(): Promise<ConnectionInfo> {
    // Check workspace connection first (may throw if not configured)
    let workspaceConnection: {value?: string} | undefined
    try {
        workspaceConnection = getWorkspaceConnection()
    } catch (_error) {
        // No workspace connection
    }

    // Check user connection (may throw if not configured)
    let userConnection: {value?: string} | undefined
    try {
        userConnection = getUserConnection()
    } catch (_error) {
        // No user connection
    }

    // Use workspace connection if available, otherwise user connection
    const connection = workspaceConnection?.value ? workspaceConnection : userConnection
    const connectionType = workspaceConnection?.value
        ? "workspace"
        : userConnection?.value
          ? "user"
          : "none"

    const hasConnection = !!connection
    const hasValue = !!connection?.value

    let keyPreview = "No key found"
    let keyLength = 0

    if (connection?.value) {
        keyLength = connection.value.length
        if (keyLength > 12) {
            keyPreview = `${connection.value.substring(0, 8)}...${connection.value.substring(keyLength - 4)}`
        } else {
            keyPreview = `${connection.value.substring(0, 3)}...${connection.value.substring(keyLength - 2)}`
        }
    }

    // Run connection test
    const testResult = await testConnection()

    return {
        hasConnection,
        hasValue,
        keyPreview,
        keyLength,
        connectionType,
        testResult,
    }
}

