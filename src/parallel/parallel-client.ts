import {ParallelApiError} from "./parallel-error"

const BASE_URL = "https://api.parallel.ai"

interface FetchOptions {
    method: "GET" | "POST" | "PATCH" | "DELETE"
    body?: unknown
    headers?: Record<string, string>
}

/**
 * Generic fetch wrapper for Parallel API calls
 * Automatically adds x-api-key header and handles errors
 */
export async function parallelFetch<T>(
    endpoint: string,
    options: FetchOptions,
    apiKey: string
): Promise<T> {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: options.method,
        headers: {
            "x-api-key": apiKey,
            "Content-Type": "application/json",
            ...(options.headers || {}),
        },
        body: options.body ? JSON.stringify(options.body) : undefined,
    })

    const text = await response.text()
    let json: unknown
    try {
        json = text ? JSON.parse(text) : undefined
    } catch {
        // If parsing fails, treat as plain text response
        json = {message: text}
    }

    if (!response.ok) {
        let errorMessage = response.statusText

        if (
            json &&
            typeof json === "object" &&
            "error" in json &&
            typeof json.error === "object" &&
            json.error &&
            "message" in json.error &&
            typeof json.error.message === "string"
        ) {
            errorMessage = json.error.message
        }

        throw new ParallelApiError(response.status, errorMessage, json)
    }

    return json as T
}
