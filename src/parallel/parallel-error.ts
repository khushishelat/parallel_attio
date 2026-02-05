/**
 * Custom error class for Parallel API errors
 */
export class ParallelApiError extends Error {
    constructor(
        public readonly status: number,
        message: string,
        public readonly body?: unknown
    ) {
        super(message)
        this.name = "ParallelApiError"
    }
}
