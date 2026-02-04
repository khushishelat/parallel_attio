import {showToast} from "attio/client"
import type {App} from "attio"
import cancelAllMonitors from "../../parallel/monitors/cancel-all-monitors.server"

/**
 * Action to cancel all monitors and clean up Attio records
 * Can be triggered from any company record
 */
export const cleanupAllMonitorsAction: App.Record.Action = {
    id: "cleanup-all-monitors",
    label: "🧹 Cleanup All Monitors",
    objects: ["companies"],

    onTrigger: async ({recordId: _recordId}: {recordId: string}) => {
        const {hideToast: hideProgressToast} = await showToast({
            title: "Cancelling monitors...",
            text: "This may take a minute. Finding all monitors to cancel...",
            variant: "neutral",
            dismissable: false,
        })

        try {
            const result = await cancelAllMonitors()

            await hideProgressToast()

            // Show detailed results
            if (result.totalFailed === 0 && result.totalNotFound === 0) {
                await showToast({
                    title: "All monitors cancelled",
                    text: `Successfully cancelled ${result.totalCancelled} monitors and cleared all company records.`,
                    variant: "success",
                })
            } else if (result.totalCancelled > 0) {
                await showToast({
                    title: "Monitors partially cancelled",
                    text: `Cancelled: ${result.totalCancelled}, Failed: ${result.totalFailed}, Not Found: ${result.totalNotFound}`,
                    variant: "warning",
                })
            } else {
                await showToast({
                    title: "No monitors cancelled",
                    text: `Not Found: ${result.totalNotFound}, Failed: ${result.totalFailed}. Check logs for details.`,
                    variant: "error",
                })
            }

            console.log("Cleanup results:", result.results)
        } catch (error) {
            await hideProgressToast()

            await showToast({
                title: "Cleanup failed",
                text: error instanceof Error ? error.message : "Unknown error occurred",
                variant: "error",
            })

            console.error("Cleanup error:", error)
        }
    },
}
