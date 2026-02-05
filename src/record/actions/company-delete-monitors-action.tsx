import type {App} from "attio"
import {showDialog, showToast} from "attio/client"
import getCompany from "../../attio/get-company.server"
import {getTextValue} from "../../attio/schemas"
import {DeleteMonitorsDialog} from "../../components/delete-monitors-dialog"

export const companyDeleteMonitorsAction: App.Record.Action = {
    id: "company-delete-monitors-action",
    label: "Delete Monitor(s)",
    icon: "avatar_dark.png" as any,
    objects: ["companies"],
    onTrigger: async ({recordId}: {recordId: string}) => {
        try {
            // Fetch company
            const company = await getCompany(recordId)
            const monitorIdsValue = getTextValue(company.values.pws_monitor_id) || ""

            // Parse comma-separated monitor IDs
            const monitorIds = monitorIdsValue
                .split(",")
                .map((id) => id.trim())
                .filter(Boolean)

            // Check if there are any monitors to delete
            if (monitorIds.length === 0) {
                await showToast({
                    title: "No monitors found",
                    text: "This company doesn't have any active monitors.",
                    variant: "neutral",
                })
                return
            }

            // Show dialog
            await showDialog({
                title: "Delete Monitors",
                Dialog: ({hideDialog}: {hideDialog: () => void}) => (
                    <DeleteMonitorsDialog
                        companyRecordId={recordId}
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
