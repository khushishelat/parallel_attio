// Script to check status and results of specific monitors
// Usage: PARALLEL_API_KEY=your_key node check-monitor-status.js

const MONITORS_TO_CHECK = [
    "monitor_1843dfa742364212a0cf8a5a822cc927",
    "monitor_32d44f634deb4797b47c2996411d73af",
    "monitor_9f1bac4fe49345f28ec62ab7277d23db",
    "monitor_c1db8360b3ab48189b0dc6101eeebf57",
    "monitor_0d5b29884ac343c5b14e9f6dd07ae325",
    "monitor_8ef43463f72741a8838aa19ac0701cba",
    "monitor_4c8ab88122d849a78fd773e7e9673ae3",
    "monitor_2fcc5605091146a98311706a8e4ef793",
]

async function getMonitorDetails(monitorId, apiKey) {
    try {
        const response = await fetch(`https://api.parallel.ai/v1alpha/monitors/${monitorId}`, {
            method: "GET",
            headers: {
                "x-api-key": apiKey,
                "Content-Type": "application/json",
            },
        })

        if (response.status === 404) {
            return {status: "not_found", data: null}
        }

        if (!response.ok) {
            const errorText = await response.text().catch(() => "Unknown error")
            return {status: "error", error: errorText, data: null}
        }

        const data = await response.json()
        return {status: "success", data}
    } catch (error) {
        return {status: "error", error: error.message, data: null}
    }
}

async function getMonitorExecutions(monitorId, apiKey) {
    try {
        const response = await fetch(
            `https://api.parallel.ai/v1alpha/monitors/${monitorId}/executions?limit=10`,
            {
                method: "GET",
                headers: {
                    "x-api-key": apiKey,
                    "Content-Type": "application/json",
                },
            }
        )

        if (!response.ok) {
            return {status: "error", executions: []}
        }

        const data = await response.json()
        return {status: "success", executions: data.executions || data.data || []}
    } catch (error) {
        return {status: "error", executions: [], error: error.message}
    }
}

async function getMonitorEvents(monitorId, apiKey) {
    try {
        const response = await fetch(
            `https://api.parallel.ai/v1alpha/monitors/${monitorId}/events?limit=10`,
            {
                method: "GET",
                headers: {
                    "x-api-key": apiKey,
                    "Content-Type": "application/json",
                },
            }
        )

        if (!response.ok) {
            return {status: "error", events: []}
        }

        const data = await response.json()
        return {status: "success", events: data.events || data.data || []}
    } catch (error) {
        return {status: "error", events: [], error: error.message}
    }
}

function formatTimestamp(isoString) {
    if (!isoString) return "N/A"
    const date = new Date(isoString)
    return date.toLocaleString()
}

async function checkMonitor(monitorId, apiKey) {
    console.log(`\n${"=".repeat(80)}`)
    console.log(`📊 Monitor: ${monitorId}`)
    console.log("=".repeat(80))

    // Get monitor details
    const details = await getMonitorDetails(monitorId, apiKey)

    if (details.status === "not_found") {
        console.log("❌ Status: NOT FOUND (monitor doesn't exist)")
        return {
            monitorId,
            status: "not_found",
            hasEvents: false,
            executionCount: 0,
        }
    }

    if (details.status === "error") {
        console.log(`❌ Error fetching details: ${details.error}`)
        return {
            monitorId,
            status: "error",
            hasEvents: false,
            executionCount: 0,
        }
    }

    const monitor = details.data
    console.log(`✅ Status: ${monitor.status?.toUpperCase() || "UNKNOWN"}`)
    console.log(`📅 Created: ${formatTimestamp(monitor.created_at)}`)
    console.log(`⏱️  Cadence: ${monitor.cadence || "unknown"}`)
    console.log(`🏢 Company: ${monitor.metadata?.company_name || "Unknown"}`)

    // Show query (first 150 chars)
    const query = monitor.query || ""
    const queryPreview = query.length > 150 ? query.substring(0, 150) + "..." : query
    console.log(`🔍 Query: ${queryPreview}`)

    // Check webhook config
    console.log(`\n📡 Webhook Configuration:`)
    if (monitor.webhook) {
        console.log(`   URL: ${monitor.webhook.url}`)
        console.log(`   Event Types: ${monitor.webhook.event_types?.join(", ") || "none"}`)
    } else {
        console.log(`   ⚠️  No webhook configured!`)
    }

    // Get executions
    console.log(`\n🔄 Recent Executions:`)
    const executionsResult = await getMonitorExecutions(monitorId, apiKey)

    if (executionsResult.executions.length === 0) {
        console.log("   No executions yet (monitor hasn't run)")
    } else {
        console.log(`   Total executions: ${executionsResult.executions.length}`)
        executionsResult.executions.slice(0, 5).forEach((exec, i) => {
            const status = exec.status || "unknown"
            const timestamp = formatTimestamp(exec.created_at || exec.executed_at)
            const eventCount = exec.event_count || exec.events_detected || 0
            console.log(
                `   ${i + 1}. ${timestamp} - ${status.toUpperCase()} - ${eventCount} events detected`
            )
        })
    }

    // Get events
    console.log(`\n🎯 Detected Events:`)
    const eventsResult = await getMonitorEvents(monitorId, apiKey)

    const hasEvents = eventsResult.events.length > 0

    if (!hasEvents) {
        console.log("   📭 No events detected yet")
    } else {
        console.log(`   📬 Total events: ${eventsResult.events.length}`)
        eventsResult.events.slice(0, 3).forEach((event, i) => {
            const date = event.event_date || formatTimestamp(event.created_at)
            const preview = event.output || event.description || event.title || "No description"
            const previewShort = preview.length > 100 ? preview.substring(0, 100) + "..." : preview
            console.log(`\n   Event ${i + 1}:`)
            console.log(`   📅 Date: ${date}`)
            console.log(`   📝 ${previewShort}`)
            if (event.source_urls && event.source_urls.length > 0) {
                console.log(`   🔗 Sources: ${event.source_urls.length} URLs`)
            }
        })
    }

    return {
        monitorId,
        status: monitor.status,
        hasEvents,
        eventCount: eventsResult.events.length,
        executionCount: executionsResult.executions.length,
        companyName: monitor.metadata?.company_name,
    }
}

async function main() {
    const apiKey = process.env.PARALLEL_API_KEY

    if (!apiKey) {
        console.error("❌ Error: PARALLEL_API_KEY environment variable not set")
        console.error("Usage: PARALLEL_API_KEY=your_key node check-monitor-status.js")
        process.exit(1)
    }

    console.log("🔍 Checking status of monitors...")
    console.log(`Total monitors to check: ${MONITORS_TO_CHECK.length}\n`)

    const results = []

    for (const monitorId of MONITORS_TO_CHECK) {
        const result = await checkMonitor(monitorId, apiKey)
        results.push(result)

        // Small delay to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 500))
    }

    // Summary
    console.log(`\n\n${"=".repeat(80)}`)
    console.log("📊 SUMMARY")
    console.log("=".repeat(80))

    const active = results.filter((r) => r.status === "active").length
    const notFound = results.filter((r) => r.status === "not_found").length
    const withEvents = results.filter((r) => r.hasEvents).length
    const withoutEvents = results.filter(
        (r) => r.status === "active" && !r.hasEvents
    ).length
    const totalEvents = results.reduce((sum, r) => sum + (r.eventCount || 0), 0)
    const totalExecutions = results.reduce((sum, r) => sum + (r.executionCount || 0), 0)

    console.log(`✅ Active monitors: ${active}/${MONITORS_TO_CHECK.length}`)
    console.log(`❌ Not found: ${notFound}/${MONITORS_TO_CHECK.length}`)
    console.log(`📬 Monitors with events: ${withEvents}/${MONITORS_TO_CHECK.length}`)
    console.log(`📭 Monitors without events: ${withoutEvents}/${MONITORS_TO_CHECK.length}`)
    console.log(`🎯 Total events detected: ${totalEvents}`)
    console.log(`🔄 Total executions: ${totalExecutions}`)

    console.log(`\n📋 By Company:`)
    results
        .filter((r) => r.status !== "not_found" && r.status !== "error")
        .forEach((r) => {
            const emoji = r.hasEvents ? "📬" : "📭"
            const eventInfo = r.hasEvents ? `${r.eventCount} events` : "no events yet"
            console.log(`   ${emoji} ${r.companyName || "Unknown"}: ${eventInfo}`)
        })

    if (withoutEvents > 0) {
        console.log(`\n💡 Note: Monitors without events may be:`)
        console.log(`   - Still in their first run cycle`)
        console.log(`   - Not finding relevant news (company is quiet)`)
        console.log(`   - Query needs refinement`)
    }

    console.log("\n" + "=".repeat(80))
}

main().catch((error) => {
    console.error("Fatal error:", error)
    process.exit(1)
})
