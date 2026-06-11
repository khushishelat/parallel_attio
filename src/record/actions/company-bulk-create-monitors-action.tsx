import type {App} from "attio"
import {showDialog, showToast} from "attio/client"
import {CreateBulkMonitorsDialog} from "../../components/create-bulk-monitors-dialog"
import testConnection from "../../parallel/test-connection.server"
import getWebhookUrl from "../../utils/get-webhook-url.server"

export const companyBulkCreateMonitorsAction: App.Record.BulkAction = {
    id: "company-bulk-create-monitors-action",
    label: "Monitor Companies",
    icon: "monitor_light.png" as any,
    objects: ["companies"],
    onTrigger: async ({recordIds}: {recordIds: string[]}) => {
        try {
            // Limit number of companies to avoid overwhelming the system
            if (recordIds.length > 50) {
                await showToast({
                    variant: "error",
                    title: "Too many companies selected",
                    text: "Please select 50 or fewer companies at a time to avoid rate limiting issues.",
                })
                return
            }

            // Test connection first
            const connectionTest = await testConnection()

            if (!connectionTest.success) {
                await showToast({
                    variant: "error",
                    title: "Connection Error",
                    text: connectionTest.message,
                })
                return
            }

            // Get webhook URL
            let webhookUrl: string
            try {
                webhookUrl = await getWebhookUrl()
            } catch (_error) {
                await showToast({
                    variant: "error",
                    title: "Webhook Not Configured",
                    text: "Please go to Settings → Integrations → Remove Parallel, then re-add it to register the webhook.",
                })
                return
            }

            // Show dialog immediately (don't fetch company names - too slow)
            await showDialog({
                title: "Monitor Multiple Companies",
                Dialog: ({hideDialog}: {hideDialog: () => void}) => (
                    <CreateBulkMonitorsDialog
                        companyRecordIds={recordIds}
                        webhookUrl={webhookUrl}
                        onDone={hideDialog}
                    />
                ),
            })
        } catch (error) {
            await showToast({
                variant: "error",
                title: "Error",
                text: error instanceof Error ? error.message : "Failed to load companies",
            })
        }
    },
}
