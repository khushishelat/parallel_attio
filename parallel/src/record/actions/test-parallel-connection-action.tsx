import type {App} from "attio"
import {showToast} from "attio/client"
import getConnectionInfo from "../../parallel/get-connection-info.server"

/**
 * Debug action to test Parallel API connection
 * Shows detailed connection diagnostics
 */
export const testParallelConnectionAction: App.Record.Action = {
    id: "test-parallel-connection-action",
    label: "🔍 Test Parallel Connection (Debug)",
    objects: ["companies"],
    onTrigger: async () => {
        try {
            // Get connection info
            const info = await getConnectionInfo()

            console.log("=== Parallel Connection Debug ===")
            console.log("Connection exists:", info.hasConnection)
            console.log("API key present:", info.hasValue)
            console.log("API key preview:", info.keyPreview)
            console.log("Full key length:", info.keyLength)
            console.log("Test result:", info.testResult)
            console.log("=================================")

            // Show result to user
            if (info.testResult.success) {
                await showToast({
                    variant: "success",
                    title: "✅ Connection Test Passed",
                    text: `${info.testResult.message}\n\nConnection type: ${info.connectionType}\nAPI Key: ${info.keyPreview}\nKey length: ${info.keyLength} characters`,
                })
            } else {
                await showToast({
                    variant: "error",
                    title: "❌ Connection Test Failed",
                    text: `${info.testResult.message}\n\nConnection type: ${info.connectionType}\nHas connection: ${info.hasConnection}\nAPI key present: ${info.hasValue}\nAPI key preview: ${info.keyPreview}\nKey length: ${info.keyLength}`,
                })
            }
        } catch (error) {
            console.error("Connection test error:", error)
            await showToast({
                variant: "error",
                title: "Test Error",
                text: error instanceof Error ? error.message : "Unknown error occurred",
            })
        }
    },
}

