import {Button, Forms, showDialog, showToast, useForm} from "attio/client"
import deleteMonitors from "../parallel/monitors/delete-monitors.server"

// Build form schema dynamically based on monitor IDs
function buildFormSchema(monitorIds: string[]) {
    const schema: Record<string, ReturnType<typeof Forms.boolean>> = {}
    for (const monitorId of monitorIds) {
        schema[monitorId] = Forms.boolean()
    }
    return schema
}

export function DeleteMonitorsDialog({
    companyRecordId,
    monitorIds,
    onDone,
}: {
    companyRecordId: string
    monitorIds: string[]
    onDone: () => void
}) {
    const formSchema = buildFormSchema(monitorIds)

    // Initialize all checkboxes to false
    const initialValues: Record<string, boolean> = {}
    for (const monitorId of monitorIds) {
        initialValues[monitorId] = false
    }

    const {Form, Toggle, SubmitButton} = useForm(formSchema, initialValues)

    return (
        <Form
            onSubmit={async (values) => {
                try {
                    // Get selected monitor IDs
                    const selectedMonitorIds = Object.entries(values)
                        .filter(([_id, isSelected]) => isSelected)
                        .map(([id, _isSelected]) => id)

                    if (selectedMonitorIds.length === 0) {
                        await showToast({
                            variant: "error",
                            title: "No monitors selected",
                            text: "Please select at least one monitor to delete.",
                        })
                        return
                    }

                    // Show confirmation dialog
                    await showDialog({
                        title: "Confirm Deletion",
                        Dialog: ({hideDialog}: {hideDialog: () => void}) => (
                            <>
                                <div>
                                    Are you sure you want to delete {selectedMonitorIds.length}{" "}
                                    monitor(s)? This action cannot be undone.
                                </div>
                                <Button label="Cancel" variant="secondary" onClick={hideDialog} />
                                <Button
                                    label="Delete"
                                    variant="destructive"
                                    onClick={async () => {
                                        hideDialog()

                                        const {hideToast: hideDeletingToast} = await showToast({
                                            title: "Deleting monitors...",
                                            text: `Deleting ${selectedMonitorIds.length} monitor(s)`,
                                            dismissable: false,
                                            variant: "neutral",
                                        })

                                        const result = await deleteMonitors({
                                            companyRecordId,
                                            monitorIds: selectedMonitorIds,
                                        })

                                        await hideDeletingToast()

                                        if (result.success) {
                                            await showToast({
                                                title: "Monitors deleted",
                                                text: `Successfully deleted ${result.deletedCount} monitor(s).`,
                                                variant: "success",
                                            })
                                            onDone()
                                        } else {
                                            await showToast({
                                                title: "Deletion failed",
                                                text:
                                                    result.message || "Failed to delete monitors.",
                                                variant: "error",
                                            })
                                        }
                                    }}
                                />
                            </>
                        ),
                    })
                } catch (error) {
                    await showToast({
                        variant: "error",
                        title: "Failed to delete monitors",
                        text: error instanceof Error ? error.message : undefined,
                    })
                }
            }}
        >
            {monitorIds.map((monitorId) => (
                <Toggle key={monitorId} label={monitorId} name={monitorId} />
            ))}

            <Button label="Cancel" variant="secondary" onClick={onDone} />
            <SubmitButton label="Delete Selected" />
        </Form>
    )
}
