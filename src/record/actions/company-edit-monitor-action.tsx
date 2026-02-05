import type {App} from "attio"
import {showDialog, showToast} from "attio/client"
import getCompany from "../../attio/get-company.server"
import {getTextValue} from "../../attio/schemas"
import {EditMonitorDialog} from "../../components/edit-monitor-dialog"

export const companyEditMonitorAction: App.Record.Action = {
    id: "company-edit-monitor-action",
    label: "Edit Monitor",
    icon: "avatar_dark.png" as any,
    objects: ["companies"],
    onTrigger: async ({recordId}: {recordId: string}) => {
        try {
            // Fetch company
            const company = await getCompany(recordId)
            const companyName = getTextValue(company.values.name) || "this company"
            const monitorIdsValue = getTextValue(company.values.pws_monitor_id) || ""

            // Parse comma-separated monitor IDs
            const monitorIds = monitorIdsValue
                .split(",")
                .map((id) => id.trim())
                .filter(Boolean)

            // Check if there are any monitors to edit
            if (monitorIds.length === 0) {
                await showToast({
                    title: "No monitors found",
                    text: "This company doesn't have any active monitors to edit.",
                    variant: "neutral",
                })
                return
            }

            // Extract primary domain
            const domains =
                company.values.domains
                    ?.filter((d) => d.active_until === null)
                    .map((d) => d.domain)
                    .filter(Boolean) || []
            const primaryDomain = domains[0] || ""

            // Show dialog
            await showDialog({
                title: "Edit Monitor",
                Dialog: ({hideDialog}: {hideDialog: () => void}) => (
                    <EditMonitorDialog
                        companyName={companyName}
                        companyDomain={primaryDomain}
                        monitorIds={monitorIds}
                        onDone={hideDialog}
                    />
                ),
            })
        } catch (error) {
            await showToast({
                variant: "error",
                title: "Error",
                text: error instanceof Error ? error.message : "Failed to load monitors",
            })
        }
    },
}
