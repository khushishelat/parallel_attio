import type {App} from "attio"

import {companyCreateMonitorAction} from "./record/actions/company-create-monitor-action"
import {testParallelConnectionAction} from "./record/actions/test-parallel-connection-action"

export const app: App = {
    record: {
        /** @see https://docs.attio.com/sdk/entry-points/record-action  */
        actions: [companyCreateMonitorAction, testParallelConnectionAction],
        /** @see https://docs.attio.com/sdk/entry-points/bulk-record-action */
        bulkActions: [],
        /** @see https://docs.attio.com/sdk/entry-points/record-widget */
        widgets: [],
    },
    callRecording: {
        /** @see https://docs.attio.com/sdk/entry-points/call-recording-insight-text-selection-action */
        insight: {
            textActions: [],
        },
        /** @see https://docs.attio.com/sdk/entry-points/call-recording-summary-text-selection-action */
        summary: {
            textActions: [],
        },
        /** @see https://docs.attio.com/sdk/entry-points/call-recording-transcript-text-selection-action */
        transcript: {
            textActions: [],
        },
    },
}
