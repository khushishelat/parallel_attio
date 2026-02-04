import type {App} from "attio"
import {showDialog, showToast} from "attio/client"
import getCompany from "../../attio/get-company.server"
import {getTextValue} from "../../attio/schemas"
import testConnection from "../../parallel/test-connection.server"
import getWebhookUrl from "../../utils/get-webhook-url.server"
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
            const existingMonitorId = getTextValue(company.values.pws_monitor_id)

            // Extract primary domain
            const domains =
                company.values.domains
                    ?.filter((d) => d.active_until === null)
                    .map((d) => d.domain)
                    .filter(Boolean) || []
            const primaryDomain = domains[0] || ""

            // Check if monitor already exists
            if (existingMonitorId) {
                const monitorStatus = company.values.pws_monitor_status?.[0]?.option?.title

                await showToast({
                    title: "Monitor already active",
                    text: `Status: ${monitorStatus || "unknown"}`,
                    variant: "neutral",
                })
                return
            }

            // Get webhook URL from workspace settings
            // This URL is registered during connection.added event
            let webhookUrl: string
            try {
                webhookUrl = await getWebhookUrl()
            } catch (error) {
                await showToast({
                    variant: "error",
                    title: "Webhook Not Configured",
                    text:
                        error instanceof Error
                            ? error.message
                            : "Please remove and re-add your Parallel connection.",
                })
                return
            }

            // Show dialog
            await showDialog({
                title: "Monitor Company News",
                Dialog: ({hideDialog}: {hideDialog: () => void}) => (
                    <CreateMonitorDialog
                        companyRecordId={recordId}
                        companyName={companyName}
                        companyDomain={primaryDomain}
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
