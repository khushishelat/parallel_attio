import {Button, Forms, showToast, useForm} from "attio/client"
import createMonitorAndUpdateCompany from "../parallel/monitors/create-monitor-and-update-company.server"

const cadenceOptions = [
    {label: "Hourly", value: "hourly"},
    {label: "Daily", value: "daily"},
    {label: "Weekly", value: "weekly"},
    {label: "Every Two Weeks", value: "every_two_weeks"},
]

const formSchema = {
    query: Forms.string(),
    cadence: Forms.string(),
    companyRecordId: Forms.string(),
    companyName: Forms.string(),
    companyDomain: Forms.string().optional(),
    webhookUrl: Forms.string(),
    createdBy: Forms.string().optional(),
}

export function CreateMonitorDialog({
    companyRecordId,
    companyName,
    companyDomain = "",
    webhookUrl,
    createdBy = "attio-user",
    onDone,
}: {
    companyRecordId: string
    companyName: string
    companyDomain?: string
    webhookUrl: string
    createdBy?: string
    onDone: () => void
}) {
    const companyContext = companyDomain
        ? `Company: ${companyName} (${companyDomain})\n\n`
        : `Company: ${companyName}\n\n`

    const defaultQuery = `${companyContext}Extract recent news and material updates about ${companyName}. Focus on product launches, funding, partnerships, and leadership changes.`

    const {Form, TextInput, Combobox, SubmitButton} = useForm(formSchema, {
        companyRecordId,
        companyName,
        companyDomain,
        webhookUrl,
        query: defaultQuery,
        cadence: "daily",
        createdBy,
    })

    return (
        <Form
            onSubmit={async (values) => {
                try {
                    // Create monitor and update company
                    const {hideToast: hideCreatingToast} = await showToast({
                        title: "Creating monitor...",
                        dismissable: false,
                        variant: "neutral",
                    })

                    await createMonitorAndUpdateCompany(
                        {
                            query: values.query,
                            cadence: values.cadence as
                                | "hourly"
                                | "daily"
                                | "weekly"
                                | "every_two_weeks",
                            webhook: {
                                url: values.webhookUrl,
                                event_types: [
                                    "monitor.event.detected",
                                    "monitor.execution.completed",
                                    "monitor.execution.failed",
                                ],
                            },
                            metadata: {
                                company_record_id: values.companyRecordId,
                                company_name: values.companyName,
                                created_by: values.createdBy || "attio-user",
                            },
                        },
                        values.companyRecordId
                    )

                    await hideCreatingToast()

                    await showToast({
                        title: "Monitor created",
                        text: "Updates will appear in News Updates.",
                        variant: "success",
                    })

                    onDone()
                } catch (error) {
                    await showToast({
                        variant: "error",
                        title: "Failed to create monitor",
                        text: error instanceof Error ? error.message : undefined,
                    })
                }
            }}
        >
            <TextInput label="Query" name="query" placeholder="Enter monitoring query..." />

            <Combobox label="Cadence" name="cadence" options={cadenceOptions} />

            <Button label="Cancel" variant="secondary" onClick={onDone} />
            <SubmitButton label="Create Monitor" />
        </Form>
    )
}
