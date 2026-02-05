import {getWorkspaceConnection, getUserConnection} from "attio/server"
import {logError, logInfo} from "../utils/logger"

interface ConnectionTestResult {
    success: boolean
    message: string
    hasConnection: boolean
    apiKeyPresent: boolean
    apiTestPassed?: boolean
}

/**
 * Tests the Parallel API connection
 * Returns diagnostic information about the connection status
 * Checks both workspace and user connections
 */
export default async function testConnection(): Promise<ConnectionTestResult> {
    // Step 1: Check if connection exists (workspace or user)
    let workspaceConnection: {value?: string} | undefined
    try {
        workspaceConnection = getWorkspaceConnection()
    } catch (_error) {
        // No workspace connection
    }

    let userConnection: {value?: string} | undefined
    try {
        userConnection = getUserConnection()
    } catch (_error) {
        // No user connection
    }

    const connection = workspaceConnection?.value ? workspaceConnection : userConnection

    if (!connection) {
        logError("No workspace or user connection configured")
        return {
            success: false,
            message:
                "No connection configured. Please add a workspace or user connection in Attio app settings.",
            hasConnection: false,
            apiKeyPresent: false,
        }
    }

    if (!connection.value) {
        logError("Connection exists but has no value")
        return {
            success: false,
            message: "Connection configured but API key is empty.",
            hasConnection: true,
            apiKeyPresent: false,
        }
    }

    logInfo("Testing Parallel API connection", {
        action: "test_connection",
    })

    // Step 2: Test the API key with a simple request
    try {
        // We'll just try to hit the base API endpoint to verify auth
        const response = await fetch("https://api.parallel.ai/v1alpha/monitors", {
            method: "GET",
            headers: {
                "x-api-key": connection.value,
                "Content-Type": "application/json",
            },
        })

        if (response.ok || response.status === 404) {
            // 200 OK or 404 (no monitors yet) both mean the API key is valid
            logInfo("Parallel API connection test passed", {
                status: response.status,
            })

            return {
                success: true,
                message: "Connection successful! Parallel API key is valid.",
                hasConnection: true,
                apiKeyPresent: true,
                apiTestPassed: true,
            }
        }

        if (response.status === 401 || response.status === 403) {
            logError("Parallel API key is invalid", {
                status: response.status,
            })

            return {
                success: false,
                message: "API key is invalid or expired. Please check your Parallel API key.",
                hasConnection: true,
                apiKeyPresent: true,
                apiTestPassed: false,
            }
        }

        // Other error
        logError("Parallel API request failed", {
            status: response.status,
            statusText: response.statusText,
        })

        return {
            success: false,
            message: `API request failed with status ${response.status}: ${response.statusText}`,
            hasConnection: true,
            apiKeyPresent: true,
            apiTestPassed: false,
        }
    } catch (error) {
        logError("Failed to test Parallel API connection", {
            error_msg: error instanceof Error ? error.message : String(error),
        })

        return {
            success: false,
            message: `Network error: ${error instanceof Error ? error.message : "Unknown error"}`,
            hasConnection: true,
            apiKeyPresent: true,
            apiTestPassed: false,
        }
    }
}
