import {Button, Forms, showToast, useForm} from "attio/client"
import updateMonitor from "../parallel/monitors/update-monitor.server"

const cadenceOptions = [
    {label: "Hourly", value: "hourly"},
    {label: "Daily", value: "daily"},
    {label: "Weekly", value: "weekly"},
    {label: "Every Two Weeks", value: "every_two_weeks"},
]

const formSchema = {
    monitorId: Forms.string(),
    query: Forms.string().multiline(),
    cadence: Forms.string(),
}

export function EditMonitorDialog({
    companyName,
    companyDomain,
    monitorIds,
    onDone,
}: {
    companyName: string
    companyDomain: string
    monitorIds: string[]
    onDone: () => void
}) {
    const monitorOptions = monitorIds.map((id) => ({
        label: id,
        value: id,
    }))

    const companyContext = companyDomain
        ? `Company: ${companyName} (${companyDomain})\n\n`
        : `Company: ${companyName}\n\n`

    const defaultQuery = `${companyContext}Extract recent news and material updates about ${companyName}. Focus on product launches, funding, partnerships, and leadership changes.`

    const {Form, Combobox, TextInput, SubmitButton} = useForm(formSchema, {
        monitorId: "",
        query: defaultQuery,
        cadence: "daily",
    })

    return (
        <Form
            onSubmit={async (values) => {
                if (!values.monitorId) {
                    await showToast({
                        variant: "error",
                        title: "No monitor selected",
                        text: "Please select a monitor to edit.",
                    })
                    return
                }

                try {
                    const {hideToast: hideUpdatingToast} = await showToast({
                        title: "Updating monitor...",
                        dismissable: false,
                        variant: "neutral",
                    })

                    await updateMonitor({
                        monitorId: values.monitorId,
                        query: values.query,
                        cadence: values.cadence as
                            | "hourly"
                            | "daily"
                            | "weekly"
                            | "every_two_weeks",
                    })

                    await hideUpdatingToast()

                    await showToast({
                        title: "Monitor updated",
                        text: "Monitor has been updated successfully.",
                        variant: "success",
                    })

                    onDone()
                } catch (error) {
                    await showToast({
                        variant: "error",
                        title: "Failed to update monitor",
                        text: error instanceof Error ? error.message : undefined,
                    })
                }
            }}
        >
            <Combobox label="Select Monitor" name="monitorId" options={monitorOptions} />

            <TextInput label="Query" name="query" placeholder="Enter monitoring query..." />

            <Combobox label="Cadence" name="cadence" options={cadenceOptions} />

            <Button label="Cancel" variant="secondary" onClick={onDone} />
            <SubmitButton label="Update Monitor" />
        </Form>
    )
}
