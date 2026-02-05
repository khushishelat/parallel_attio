// Script to list all monitors in your Parallel account
// Usage: PARALLEL_API_KEY=your_key node list-monitors.js

async function listMonitors(apiKey) {
    try {
        const response = await fetch("https://api.parallel.ai/v1alpha/monitors", {
            method: "GET",
            headers: {
                "x-api-key": apiKey,
                "Content-Type": "application/json",
            },
        })

        if (!response.ok) {
            const errorText = await response.text().catch(() => "Unknown error")
            console.error(`❌ Failed to list monitors: ${response.status} - ${errorText}`)
            return null
        }

        const data = await response.json()
        return data
    } catch (error) {
        console.error(`❌ Error listing monitors: ${error.message}`)
        return null
    }
}

async function main() {
    const apiKey = process.env.PARALLEL_API_KEY

    if (!apiKey) {
        console.error("❌ Error: PARALLEL_API_KEY environment variable not set")
        console.error("Usage: PARALLEL_API_KEY=your_key node list-monitors.js")
        process.exit(1)
    }

    console.log("Fetching all monitors from Parallel API...\n")

    const data = await listMonitors(apiKey)

    if (!data) {
        console.error("Failed to fetch monitors")
        process.exit(1)
    }

    console.log("Raw API response:")
    console.log(JSON.stringify(data, null, 2))

    // Try to parse monitors array
    const monitors = data.monitors || data.data || data

    if (Array.isArray(monitors)) {
        console.log(`\n${"=".repeat(50)}`)
        console.log(`Total monitors found: ${monitors.length}`)
        console.log("=".repeat(50))

        if (monitors.length > 0) {
            console.log("\nMonitor IDs:")
            monitors.forEach((monitor, index) => {
                const id = monitor.monitor_id || monitor.id
                const status = monitor.status || "unknown"
                const query = monitor.query?.substring(0, 60) || "N/A"
                console.log(`${index + 1}. ${id} [${status}]`)
                console.log(`   Query: ${query}...`)
            })
        }
    } else {
        console.log("\n⚠️  Response is not an array. Check raw response above.")
    }
}

main().catch((error) => {
    console.error("Fatal error:", error)
    process.exit(1)
})
