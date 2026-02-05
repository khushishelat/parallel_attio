// Debug script to test finding companies by monitor ID
// Usage: ATTIO_API_KEY=your_key node debug-find-company.js

const TEST_MONITOR_ID = "monitor_c1db8360b3ab48189b0dc6101eeebf57" // Anthropic monitor

async function testFindCompany(monitorId, apiKey) {
    console.log(`\n🔍 Testing query for monitor: ${monitorId}`)
    console.log("=".repeat(80))

    // Test 1: Using "contains" filter
    console.log("\n📋 Test 1: Using 'contains' filter")
    try {
        const response1 = await fetch("https://api.attio.com/v2/objects/companies/records/query", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                filters: [
                    {
                        attribute: "pws_monitor_id",
                        contains: monitorId,
                    },
                ],
                limit: 100,
            }),
        })

        const data1 = await response1.json()
        console.log(`Status: ${response1.status}`)
        console.log(`Results: ${data1.data?.length || 0} companies found`)

        if (data1.data && data1.data.length > 0) {
            data1.data.forEach((company, i) => {
                const name = company.values?.name?.[0]?.value || "Unknown"
                const monitorId =
                    company.values?.pws_monitor_id?.find((v) => v.active_until === null)?.value ||
                    "none"
                console.log(`  ${i + 1}. ${name}: ${monitorId}`)
            })
        } else {
            console.log("  ❌ No companies found")
            console.log("  Response:", JSON.stringify(data1, null, 2))
        }
    } catch (error) {
        console.error("  ❌ Error:", error.message)
    }

    // Test 2: Using "equals" filter (exact match)
    console.log("\n📋 Test 2: Using 'equals' filter")
    try {
        const response2 = await fetch("https://api.attio.com/v2/objects/companies/records/query", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                filters: [
                    {
                        attribute: "pws_monitor_id",
                        equals: monitorId,
                    },
                ],
                limit: 100,
            }),
        })

        const data2 = await response2.json()
        console.log(`Status: ${response2.status}`)
        console.log(`Results: ${data2.data?.length || 0} companies found`)

        if (data2.data && data2.data.length > 0) {
            data2.data.forEach((company, i) => {
                const name = company.values?.name?.[0]?.value || "Unknown"
                const monitorId =
                    company.values?.pws_monitor_id?.find((v) => v.active_until === null)?.value ||
                    "none"
                console.log(`  ${i + 1}. ${name}: ${monitorId}`)
            })
        } else {
            console.log("  ❌ No companies found")
        }
    } catch (error) {
        console.error("  ❌ Error:", error.message)
    }

    // Test 3: Get all companies and search manually
    console.log("\n📋 Test 3: Fetching all companies and searching manually")
    try {
        const response3 = await fetch("https://api.attio.com/v2/objects/companies/records/query", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                limit: 500,
            }),
        })

        const data3 = await response3.json()
        console.log(`Status: ${response3.status}`)
        console.log(`Total companies: ${data3.data?.length || 0}`)

        let found = 0
        data3.data?.forEach((company) => {
            const name = company.values?.name?.[0]?.value || "Unknown"
            const storedMonitorId =
                company.values?.pws_monitor_id?.find((v) => v.active_until === null)?.value || ""

            if (storedMonitorId.includes(monitorId)) {
                found++
                console.log(`  ✅ FOUND: ${name}`)
                console.log(`     Stored monitor ID: ${storedMonitorId}`)
                console.log(`     Looking for: ${monitorId}`)
                console.log(`     Match: ${storedMonitorId === monitorId ? "EXACT" : "CONTAINS"}`)
            }
        })

        if (found === 0) {
            console.log("  ❌ Monitor ID not found in any company records")
            console.log("\n  📝 Companies with monitor IDs:")
            data3.data
                ?.filter((c) => c.values?.pws_monitor_id?.length > 0)
                .slice(0, 10)
                .forEach((company) => {
                    const name = company.values?.name?.[0]?.value || "Unknown"
                    const monitorId =
                        company.values?.pws_monitor_id?.find((v) => v.active_until === null)
                            ?.value || "none"
                    console.log(`     ${name}: ${monitorId}`)
                })
        }
    } catch (error) {
        console.error("  ❌ Error:", error.message)
    }
}

async function main() {
    const attioApiKey = process.env.ATTIO_API_KEY

    if (!attioApiKey) {
        console.error("❌ Error: ATTIO_API_KEY environment variable not set")
        console.error("Usage: ATTIO_API_KEY=your_key node debug-find-company.js")
        process.exit(1)
    }

    await testFindCompany(TEST_MONITOR_ID, attioApiKey)

    console.log("\n" + "=".repeat(80))
    console.log("\n💡 This will help us understand why the webhook can't find companies")
}

main().catch((error) => {
    console.error("Fatal error:", error)
    process.exit(1)
})
