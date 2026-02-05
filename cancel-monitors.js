// Quick script to cancel specific monitors
// Usage: PARALLEL_API_KEY=your_key node cancel-monitors.js

const MONITORS_TO_CANCEL = [
    "monitor_787f5678c530404d85c87d3a6b117447",
    "monitor_87ac2f366ead4ce7815d3811814055c8",

    "monitor_3cc5f55397f941c9b0915145af13026b",
    "monitor_323b845582ce4120a4c45b1c675e7f32",

    "monitor_0d90c9535b43487b9141a810876e9900",
    "monitor_0468a9bdf8964079b63d54d47fa0d95f",

    "monitor_117a7f6a32cd42bc9bb690776baafe1e",
    "monitor_4dca4ae6822746ba8211aafee443c143",

    "monitor_3ce60fd7ec644631875a50080c502a88",
    "monitor_8b6cd3e1072e4357a3becbed06eb9dab",

    "monitor_6b77c2470e27487db7655fbe0e60c214",
    "monitor_b2f58a5803c2456dae874a9a5375af55",

    "monitor_c1acf1ced6b044388a9ee5a1387fa06e",
    "monitor_418f88c5ec39410b9c9e9441ebc923d5",
]

async function cancelMonitor(monitorId, apiKey) {
    try {
        const response = await fetch(`https://api.parallel.ai/v1alpha/monitors/${monitorId}`, {
            method: "DELETE",
            headers: {
                "x-api-key": apiKey,
                "Content-Type": "application/json",
            },
        })

        if (response.status === 404) {
            console.log(`⚠️  Monitor not found (may already be deleted): ${monitorId}`)
            return {status: "not_found"}
        }

        if (!response.ok) {
            const errorText = await response.text().catch(() => "Unknown error")
            console.log(`❌ Failed to cancel ${monitorId}: ${response.status} - ${errorText}`)
            return {status: "failed", error: errorText}
        }

        console.log(`✅ Cancelled: ${monitorId}`)
        return {status: "cancelled"}
    } catch (error) {
        console.log(`❌ Error cancelling ${monitorId}: ${error.message}`)
        return {status: "failed", error: error.message}
    }
}

async function main() {
    const apiKey = process.env.PARALLEL_API_KEY

    if (!apiKey) {
        console.error("❌ Error: PARALLEL_API_KEY environment variable not set")
        console.error("Usage: PARALLEL_API_KEY=your_key node cancel-monitors.js")
        process.exit(1)
    }

    console.log(`Starting cancellation of ${MONITORS_TO_CANCEL.length} monitors...\n`)

    const results = {
        cancelled: 0,
        notFound: 0,
        failed: 0,
    }

    for (const monitorId of MONITORS_TO_CANCEL) {
        const result = await cancelMonitor(monitorId, apiKey)

        if (result.status === "cancelled") results.cancelled++
        else if (result.status === "not_found") results.notFound++
        else results.failed++

        // Small delay to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 200))
    }

    console.log("\n" + "=".repeat(50))
    console.log("Summary:")
    console.log(`✅ Cancelled: ${results.cancelled}`)
    console.log(`⚠️  Not Found: ${results.notFound}`)
    console.log(`❌ Failed: ${results.failed}`)
    console.log("=".repeat(50))
}

main().catch((error) => {
    console.error("Fatal error:", error)
    process.exit(1)
})
