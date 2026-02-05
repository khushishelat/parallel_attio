import {Button, Forms, showToast, useForm, type ComboboxOption} from "attio/client"
import createBulkMonitors from "../parallel/monitors/create-bulk-monitors.server"

const cadenceOptions = [
    {label: "Hourly", value: "hourly"},
    {label: "Daily", value: "daily"},
    {label: "Weekly", value: "weekly"},
    {label: "Every Two Weeks", value: "every_two_weeks"},
] satisfies ComboboxOption[]

const formSchema = {
    companyRecordIds: Forms.string(),
    webhookUrl: Forms.string(),
    createdBy: Forms.string().optional(),
    executiveLeadership: Forms.boolean(),
    productAnnouncements: Forms.boolean(),
    positiveMentions: Forms.boolean(),
    negativeMentions: Forms.boolean(),
    conferencesEvents: Forms.boolean(),
    officeOpenings: Forms.boolean(),
    customQuery: Forms.string().multiline().optional(),
    cadence: Forms.string(),
}

export function CreateBulkMonitorsDialog({
    companyRecordIds,
    webhookUrl,
    createdBy = "attio-user",
    onDone,
}: {
    companyRecordIds: string[]
    webhookUrl: string
    createdBy?: string
    onDone: () => void
}) {
    const {Form, Toggle, TextInput, Combobox, SubmitButton} = useForm(formSchema, {
        companyRecordIds: companyRecordIds.join(","),
        webhookUrl,
        createdBy,
        executiveLeadership: false,
        productAnnouncements: false,
        positiveMentions: false,
        negativeMentions: false,
        conferencesEvents: false,
        officeOpenings: false,
        customQuery: "",
        cadence: "daily",
    })

    const totalCompanies = companyRecordIds.length

    return (
        <Form
            onSubmit={async (values) => {
                try {
                    const selectedTemplatesList: string[] = []
                    if (values.executiveLeadership)
                        selectedTemplatesList.push("executive_leadership")
                    if (values.productAnnouncements)
                        selectedTemplatesList.push("product_announcements")
                    if (values.positiveMentions) selectedTemplatesList.push("positive_mentions")
                    if (values.negativeMentions) selectedTemplatesList.push("negative_mentions")
                    if (values.conferencesEvents) selectedTemplatesList.push("conferences_events")
                    if (values.officeOpenings) selectedTemplatesList.push("office_openings")

                    if (selectedTemplatesList.length === 0 && !values.customQuery) {
                        await showToast({
                            variant: "error",
                            title: "No templates selected",
                            text: "Please select at least one template or enter a custom query.",
                        })
                        return
                    }

                    const totalMonitors =
                        selectedTemplatesList.length + (values.customQuery ? 1 : 0)

                    const {hideToast: hideCreatingToast} = await showToast({
                        title: "Creating monitors...",
                        text: `Creating ${totalMonitors} monitors for ${totalCompanies} companies`,
                        dismissable: false,
                        variant: "neutral",
                    })

                    const result = await createBulkMonitors({
                        companyRecordIds: values.companyRecordIds.split(","),
                        selectedTemplates: selectedTemplatesList,
                        customQuery: values.customQuery || undefined,
                        cadence: values.cadence as
                            | "hourly"
                            | "daily"
                            | "weekly"
                            | "every_two_weeks",
                        webhookUrl: values.webhookUrl,
                        createdBy: values.createdBy || "attio-user",
                    })

                    await hideCreatingToast()

                    const successCount = result.results.reduce(
                        (sum, r) => sum + r.monitorIds.length,
                        0
                    )
                    const errorCount = result.results.reduce(
                        (sum, r) => sum + (r.errors?.length || 0),
                        0
                    )

                    if (errorCount === 0) {
                        await showToast({
                            title: "Monitors created",
                            text: `Successfully created ${successCount} monitors for ${totalCompanies} companies.`,
                            variant: "success",
                        })
                    } else {
                        await showToast({
                            title: "Monitors partially created",
                            text: `Created ${successCount} monitors. ${errorCount} failed.`,
                            variant: "warning",
                        })
                    }

                    onDone()
                } catch (error) {
                    await showToast({
                        variant: "error",
                        title: "Failed to create monitors",
                        text: error instanceof Error ? error.message : undefined,
                    })
                }
            }}
        >
            <Toggle label="Executive Leadership Changes" name="executiveLeadership" />
            <Toggle label="New Product Announcements" name="productAnnouncements" />
            <Toggle label="Positive Mentions in Media or Socials" name="positiveMentions" />
            <Toggle label="Negative Mentions in Media or Socials" name="negativeMentions" />
            <Toggle label="Conferences or Events" name="conferencesEvents" />
            <Toggle label="New Office Openings" name="officeOpenings" />

            <TextInput
                label="Custom Query (Optional)"
                name="customQuery"
                placeholder="Enter custom monitoring query..."
            />

            <Combobox label="Cadence" name="cadence" options={cadenceOptions} />

            <Button label="Cancel" variant="secondary" onClick={onDone} />
            <SubmitButton label="Create Monitors" />
        </Form>
    )
}
