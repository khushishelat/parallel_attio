/**
 * Structured logger for monitoring and debugging
 */
export interface LogContext {
    timestamp?: string
    level?: "info" | "warn" | "error"
    event_type?: string
    monitor_id?: string
    company_record_id?: string
    event_group_id?: string
    action?: string
    duration_ms?: number
    error_code?: string
    error_msg?: string
    [key: string]: unknown
}

export function logInfo(message: string, context?: LogContext): void {
    console.log(
        JSON.stringify({
            timestamp: new Date().toISOString(),
            level: "info",
            message,
            ...context,
        })
    )
}

export function logWarn(message: string, context?: LogContext): void {
    console.warn(
        JSON.stringify({
            timestamp: new Date().toISOString(),
            level: "warn",
            message,
            ...context,
        })
    )
}

export function logError(message: string, context?: LogContext): void {
    console.error(
        JSON.stringify({
            timestamp: new Date().toISOString(),
            level: "error",
            message,
            ...context,
        })
    )
}
