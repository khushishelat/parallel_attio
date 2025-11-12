import type {App} from "attio"
import {showDialog, showToast} from "attio/client"
import getCompany from "../../attio/get-company.server"
import {getTextValue} from "../../attio/schemas"
import testConnection from "../../parallel/test-connection.server"
import {CreateMonitorDialog} from "../../components/create-monitor-dialog"

export const companyCreateMonitorAction: App.Record.Action = {
    id: "company-create-monitor-action",
    label: "Monitor Company News",
    objects: ["companies"],
    onTrigger: async ({recordId}: {recordId: string}) => {
        try {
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

            // Fetch company
            const company = await getCompany(recordId)
            const companyName = getTextValue(company.values.name) || "this company"
            const existingMonitorId = getTextValue(company.values.parallel_monitor_id)

            // Check if monitor already exists
            if (existingMonitorId) {
                const monitorStatus = company.values.monitor_status?.[0]?.option?.title

                await showToast({
                    title: "Monitor already active",
                    text: `Status: ${monitorStatus || "unknown"}`,
                    variant: "neutral",
                })
                return
            }

            // Use a placeholder webhook URL for now
            // This would need to be configured in production
            const webhookUrl = "https://api.attio.com/webhooks/parallel-monitor-events"

            // Show dialog
            await showDialog({
                title: "Monitor Company News",
                Dialog: ({hideDialog}: {hideDialog: () => void}) => (
                    <CreateMonitorDialog
                        companyRecordId={recordId}
                        companyName={companyName}
                        webhookUrl={webhookUrl}
                        onDone={hideDialog}
                    />
                ),
            })
        } catch (error) {
            await showToast({
                variant: "error",
                title: "Error",
                text: error instanceof Error ? error.message : "Failed to load company",
            })
        }
    },
}
