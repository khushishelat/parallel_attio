import {ATTIO_API_TOKEN} from "attio/server"

interface CreateNoteParams {
    recordId: string
    title: string
    content: string
}

/**
 * Creates a Note on a company record in Attio
 */
export default async function createNote({
    recordId,
    title,
    content,
}: CreateNoteParams): Promise<void> {
    console.log("Creating note on company:", {
        recordId,
        title,
    })

    try {
        const response = await fetch("https://api.attio.com/v2/notes", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${ATTIO_API_TOKEN}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                data: {
                    title,
                    content,
                    parent_object: "companies",
                    parent_record_id: recordId,
                },
            }),
        })

        if (!response.ok) {
            let errorBody: unknown
            try {
                errorBody = await response.json()
            } catch {
                errorBody = {statusText: response.statusText}
            }

            console.error("❌ Failed to create note:", {
                status: response.status,
                statusText: response.statusText,
                errorBody,
            })

            throw new Error(
                `Failed to create note (${response.status}): ${JSON.stringify(errorBody)}`
            )
        }

        console.log("✓ Note created successfully")
    } catch (error) {
        console.error("Failed to create note:", error)
        throw error
    }
}
