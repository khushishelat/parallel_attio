import {ATTIO_API_TOKEN} from "attio/server"
import {logError} from "../utils/logger"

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
                    format: "markdown",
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

            throw new Error(
                `Failed to create note (${response.status}): ${JSON.stringify(errorBody)}`
            )
        }
    } catch (error) {
        logError("Failed to create note", {
            company_record_id: recordId,
            error_msg: error instanceof Error ? error.message : String(error),
        })
        throw error
    }
}
