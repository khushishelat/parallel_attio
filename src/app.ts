import type {App} from "attio"

import {companyCreateMonitorAction} from "./record/actions/company-create-monitor-action"
import {companyEditMonitorAction} from "./record/actions/company-edit-monitor-action"
import {companyDeleteMonitorsAction} from "./record/actions/company-delete-monitors-action"
import {companyBulkCreateMonitorsAction} from "./record/actions/company-bulk-create-monitors-action"

export const app: App = {
    record: {
        /** @see https://docs.attio.com/sdk/entry-points/record-action  */
        actions: [
            companyCreateMonitorAction,
            companyEditMonitorAction,
            companyDeleteMonitorsAction,
        ],
        /** @see https://docs.attio.com/sdk/entry-points/bulk-record-action */
        bulkActions: [companyBulkCreateMonitorsAction],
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
