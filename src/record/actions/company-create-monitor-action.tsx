import type {App} from "attio"
import {showDialog, showToast} from "attio/client"
import getCompany from "../../attio/get-company.server"
import {getTextValue} from "../../attio/schemas"
import {CreateMonitorDialog} from "../../components/create-monitor-dialog"
import testConnection from "../../parallel/test-connection.server"
import getWebhookUrl from "../../utils/get-webhook-url.server"

export const companyCreateMonitorAction: App.Record.Action = {
    id: "company-create-monitor-action",
    label: "Create Monitor",
    icon: "avatar_dark.png" as any,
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

            // Extract primary domain
            const domains =
                company.values.domains
                    ?.filter((d) => d.active_until === null)
                    .map((d) => d.domain)
                    .filter(Boolean) || []
            const primaryDomain = domains[0] || ""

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
                title: "Create Monitor",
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
