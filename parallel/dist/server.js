var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// global-externals:attio
var require_attio = __commonJS({
  "global-externals:attio"(exports, module) {
    module.exports = ATTIO_ROOT_SDK;
  }
});

// global-externals:attio/server
var require_server = __commonJS({
  "global-externals:attio/server"(exports, module) {
    module.exports = ATTIO_SERVER_APP_SDK;
  }
});

// src/utils/settings-helpers.ts
async function getWebhookHandlerId() {
  return await (0, import_server.experimental_getWorkspaceSetting)("parallel_webhook_handler_id");
}
async function setWebhookHandlerId(id) {
  await (0, import_server.experimental_setWorkspaceSetting)("parallel_webhook_handler_id", id);
}
async function clearWebhookHandlerId() {
  await (0, import_server.experimental_setWorkspaceSetting)("parallel_webhook_handler_id", null);
}
async function getWebhookUrl() {
  return await (0, import_server.experimental_getWorkspaceSetting)("parallel_webhook_url");
}
async function setWebhookUrl(url) {
  await (0, import_server.experimental_setWorkspaceSetting)("parallel_webhook_url", url);
}
async function clearWebhookUrl() {
  await (0, import_server.experimental_setWorkspaceSetting)("parallel_webhook_url", null);
}
var import_server;
var init_settings_helpers = __esm({
  "src/utils/settings-helpers.ts"() {
    "use strict";
    import_server = __toESM(require_server());
  }
});

// src/utils/get-webhook-url.server.ts
var get_webhook_url_server_exports = {};
__export(get_webhook_url_server_exports, {
  default: () => getWebhookUrl2
});
async function getWebhookUrl2() {
  const webhookUrl = await getWebhookUrl();
  if (!webhookUrl) {
    throw new Error(
      "Parallel webhook is not configured. Please remove and re-add your Parallel connection to register the webhook handler."
    );
  }
  return webhookUrl;
}
var init_get_webhook_url_server = __esm({
  "src/utils/get-webhook-url.server.ts"() {
    "use strict";
    init_settings_helpers();
  }
});

// src/utils/ensure-parallel-connection.server.ts
var ensure_parallel_connection_server_exports = {};
__export(ensure_parallel_connection_server_exports, {
  default: () => ensureParallelConnection
});
async function ensureParallelConnection() {
  try {
    const workspaceConnection = (0, import_server2.getWorkspaceConnection)();
    if (workspaceConnection?.value) {
      return workspaceConnection.value;
    }
  } catch (_error) {
  }
  try {
    const userConnection = (0, import_server2.getUserConnection)();
    if (userConnection?.value) {
      return userConnection.value;
    }
  } catch (_error) {
  }
  throw new Error(
    "Parallel API key not configured. Please add a workspace or user connection in Attio app settings."
  );
}
var import_server2;
var init_ensure_parallel_connection_server = __esm({
  "src/utils/ensure-parallel-connection.server.ts"() {
    "use strict";
    import_server2 = __toESM(require_server());
  }
});

// src/utils/logger.ts
function logInfo(message, context) {
  console.log(
    JSON.stringify({
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      level: "info",
      message,
      ...context
    })
  );
}
function logWarn(message, context) {
  console.warn(
    JSON.stringify({
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      level: "warn",
      message,
      ...context
    })
  );
}
function logError(message, context) {
  console.error(
    JSON.stringify({
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      level: "error",
      message,
      ...context
    })
  );
}
var init_logger = __esm({
  "src/utils/logger.ts"() {
    "use strict";
  }
});

// src/parallel/test-connection.server.ts
var test_connection_server_exports = {};
__export(test_connection_server_exports, {
  default: () => testConnection
});
async function testConnection() {
  let workspaceConnection;
  try {
    workspaceConnection = (0, import_server3.getWorkspaceConnection)();
  } catch (_error) {
  }
  let userConnection;
  try {
    userConnection = (0, import_server3.getUserConnection)();
  } catch (_error) {
  }
  const connection = workspaceConnection?.value ? workspaceConnection : userConnection;
  if (!connection) {
    logError("No workspace or user connection configured");
    return {
      success: false,
      message: "No connection configured. Please add a workspace or user connection in Attio app settings.",
      hasConnection: false,
      apiKeyPresent: false
    };
  }
  if (!connection.value) {
    logError("Connection exists but has no value");
    return {
      success: false,
      message: "Connection configured but API key is empty.",
      hasConnection: true,
      apiKeyPresent: false
    };
  }
  logInfo("Testing Parallel API connection", {
    action: "test_connection"
  });
  try {
    const response = await fetch("https://api.parallel.ai/v1alpha/monitors", {
      method: "GET",
      headers: {
        "x-api-key": connection.value,
        "Content-Type": "application/json"
      }
    });
    if (response.ok || response.status === 404) {
      logInfo("Parallel API connection test passed", {
        status: response.status
      });
      return {
        success: true,
        message: "Connection successful! Parallel API key is valid.",
        hasConnection: true,
        apiKeyPresent: true,
        apiTestPassed: true
      };
    }
    if (response.status === 401 || response.status === 403) {
      logError("Parallel API key is invalid", {
        status: response.status
      });
      return {
        success: false,
        message: "API key is invalid or expired. Please check your Parallel API key.",
        hasConnection: true,
        apiKeyPresent: true,
        apiTestPassed: false
      };
    }
    logError("Parallel API request failed", {
      status: response.status,
      statusText: response.statusText
    });
    return {
      success: false,
      message: `API request failed with status ${response.status}: ${response.statusText}`,
      hasConnection: true,
      apiKeyPresent: true,
      apiTestPassed: false
    };
  } catch (error) {
    logError("Failed to test Parallel API connection", {
      error_msg: error instanceof Error ? error.message : String(error)
    });
    return {
      success: false,
      message: `Network error: ${error instanceof Error ? error.message : "Unknown error"}`,
      hasConnection: true,
      apiKeyPresent: true,
      apiTestPassed: false
    };
  }
}
var import_server3;
var init_test_connection_server = __esm({
  "src/parallel/test-connection.server.ts"() {
    "use strict";
    import_server3 = __toESM(require_server());
    init_logger();
  }
});

// src/parallel/get-connection-info.server.ts
var get_connection_info_server_exports = {};
__export(get_connection_info_server_exports, {
  default: () => getConnectionInfo
});
async function getConnectionInfo() {
  let workspaceConnection;
  try {
    workspaceConnection = (0, import_server4.getWorkspaceConnection)();
  } catch (_error) {
  }
  let userConnection;
  try {
    userConnection = (0, import_server4.getUserConnection)();
  } catch (_error) {
  }
  const connection = workspaceConnection?.value ? workspaceConnection : userConnection;
  const connectionType = workspaceConnection?.value ? "workspace" : userConnection?.value ? "user" : "none";
  const hasConnection = !!connection;
  const hasValue = !!connection?.value;
  let keyPreview = "No key found";
  let keyLength = 0;
  if (connection?.value) {
    keyLength = connection.value.length;
    if (keyLength > 12) {
      keyPreview = `${connection.value.substring(0, 8)}...${connection.value.substring(keyLength - 4)}`;
    } else {
      keyPreview = `${connection.value.substring(0, 3)}...${connection.value.substring(keyLength - 2)}`;
    }
  }
  const testResult = await testConnection();
  return {
    hasConnection,
    hasValue,
    keyPreview,
    keyLength,
    connectionType,
    testResult
  };
}
var import_server4;
var init_get_connection_info_server = __esm({
  "src/parallel/get-connection-info.server.ts"() {
    "use strict";
    import_server4 = __toESM(require_server());
    init_test_connection_server();
  }
});

// src/attio/update-company.server.ts
var update_company_server_exports = {};
__export(update_company_server_exports, {
  appendMonitorIds: () => appendMonitorIds,
  default: () => updateCompany
});
async function updateCompany(params) {
  const values = {};
  if (params.parallelMonitorId !== void 0) {
    values.pws_monitor_id = { value: params.parallelMonitorId };
  }
  if (params.monitorStatus !== void 0) {
    values.pws_monitor_status = params.monitorStatus;
  }
  if (params.lastNewsCheck !== void 0) {
    values.pws_last_news_check = { value: params.lastNewsCheck };
  }
  if (params.newsUpdates !== void 0) {
    values.pws_news_updates = { value: params.newsUpdates };
  }
  if (params.monitorIds !== void 0) {
    values.pws_monitor_id = { value: params.monitorIds.join(",") };
  }
  const requestBody = {
    data: {
      values
    }
  };
  console.log("Updating company in Attio:", {
    recordId: params.recordId,
    values
  });
  try {
    const response = await fetch(
      `https://api.attio.com/v2/objects/companies/records/${params.recordId}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${import_server5.ATTIO_API_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(requestBody)
      }
    );
    if (!response.ok) {
      let errorBody;
      try {
        errorBody = await response.json();
      } catch {
        errorBody = { statusText: response.statusText };
      }
      console.error("\u274C Attio API error:", {
        status: response.status,
        statusText: response.statusText,
        errorBody,
        requestBody
      });
      throw new Error(
        `Failed to update company (${response.status}): ${JSON.stringify(errorBody)}`
      );
    }
    console.log("\u2713 Company updated successfully in Attio");
  } catch (error) {
    console.error("Failed to update company:", error);
    throw error;
  }
}
async function appendMonitorIds({
  recordId,
  monitorIds
}) {
  const response = await fetch(`https://api.attio.com/v2/objects/companies/records/${recordId}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${import_server5.ATTIO_API_TOKEN}`,
      "Content-Type": "application/json"
    }
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch company: ${response.statusText}`);
  }
  const companyData = await response.json();
  const existingMonitorIdsValue = companyData.data?.values?.pws_monitor_id?.find(
    (v) => v.active_until === null
  )?.value || "";
  const existingMonitorIds = existingMonitorIdsValue ? existingMonitorIdsValue.split(",").map((id) => id.trim()).filter(Boolean) : [];
  const allMonitorIds = [.../* @__PURE__ */ new Set([...existingMonitorIds, ...monitorIds])];
  await updateCompany({
    recordId,
    monitorIds: allMonitorIds
  });
  console.log(`\u2713 Appended ${monitorIds.length} monitor IDs to company ${recordId}`);
}
var import_server5;
var init_update_company_server = __esm({
  "src/attio/update-company.server.ts"() {
    "use strict";
    import_server5 = __toESM(require_server());
  }
});

// node_modules/zod/dist/esm/v3/helpers/util.js
var util, objectUtil, ZodParsedType, getParsedType;
var init_util = __esm({
  "node_modules/zod/dist/esm/v3/helpers/util.js"() {
    (function(util2) {
      util2.assertEqual = (_) => {
      };
      function assertIs(_arg) {
      }
      util2.assertIs = assertIs;
      function assertNever(_x) {
        throw new Error();
      }
      util2.assertNever = assertNever;
      util2.arrayToEnum = (items) => {
        const obj = {};
        for (const item of items) {
          obj[item] = item;
        }
        return obj;
      };
      util2.getValidEnumValues = (obj) => {
        const validKeys = util2.objectKeys(obj).filter((k) => typeof obj[obj[k]] !== "number");
        const filtered = {};
        for (const k of validKeys) {
          filtered[k] = obj[k];
        }
        return util2.objectValues(filtered);
      };
      util2.objectValues = (obj) => {
        return util2.objectKeys(obj).map(function(e) {
          return obj[e];
        });
      };
      util2.objectKeys = typeof Object.keys === "function" ? (obj) => Object.keys(obj) : (object) => {
        const keys = [];
        for (const key in object) {
          if (Object.prototype.hasOwnProperty.call(object, key)) {
            keys.push(key);
          }
        }
        return keys;
      };
      util2.find = (arr, checker) => {
        for (const item of arr) {
          if (checker(item))
            return item;
        }
        return void 0;
      };
      util2.isInteger = typeof Number.isInteger === "function" ? (val) => Number.isInteger(val) : (val) => typeof val === "number" && Number.isFinite(val) && Math.floor(val) === val;
      function joinValues(array, separator = " | ") {
        return array.map((val) => typeof val === "string" ? `'${val}'` : val).join(separator);
      }
      util2.joinValues = joinValues;
      util2.jsonStringifyReplacer = (_, value) => {
        if (typeof value === "bigint") {
          return value.toString();
        }
        return value;
      };
    })(util || (util = {}));
    (function(objectUtil2) {
      objectUtil2.mergeShapes = (first, second) => {
        return {
          ...first,
          ...second
          // second overwrites first
        };
      };
    })(objectUtil || (objectUtil = {}));
    ZodParsedType = util.arrayToEnum([
      "string",
      "nan",
      "number",
      "integer",
      "float",
      "boolean",
      "date",
      "bigint",
      "symbol",
      "function",
      "undefined",
      "null",
      "array",
      "object",
      "unknown",
      "promise",
      "void",
      "never",
      "map",
      "set"
    ]);
    getParsedType = (data) => {
      const t = typeof data;
      switch (t) {
        case "undefined":
          return ZodParsedType.undefined;
        case "string":
          return ZodParsedType.string;
        case "number":
          return Number.isNaN(data) ? ZodParsedType.nan : ZodParsedType.number;
        case "boolean":
          return ZodParsedType.boolean;
        case "function":
          return ZodParsedType.function;
        case "bigint":
          return ZodParsedType.bigint;
        case "symbol":
          return ZodParsedType.symbol;
        case "object":
          if (Array.isArray(data)) {
            return ZodParsedType.array;
          }
          if (data === null) {
            return ZodParsedType.null;
          }
          if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
            return ZodParsedType.promise;
          }
          if (typeof Map !== "undefined" && data instanceof Map) {
            return ZodParsedType.map;
          }
          if (typeof Set !== "undefined" && data instanceof Set) {
            return ZodParsedType.set;
          }
          if (typeof Date !== "undefined" && data instanceof Date) {
            return ZodParsedType.date;
          }
          return ZodParsedType.object;
        default:
          return ZodParsedType.unknown;
      }
    };
  }
});

// node_modules/zod/dist/esm/v3/ZodError.js
var ZodIssueCode, quotelessJson, ZodError;
var init_ZodError = __esm({
  "node_modules/zod/dist/esm/v3/ZodError.js"() {
    init_util();
    ZodIssueCode = util.arrayToEnum([
      "invalid_type",
      "invalid_literal",
      "custom",
      "invalid_union",
      "invalid_union_discriminator",
      "invalid_enum_value",
      "unrecognized_keys",
      "invalid_arguments",
      "invalid_return_type",
      "invalid_date",
      "invalid_string",
      "too_small",
      "too_big",
      "invalid_intersection_types",
      "not_multiple_of",
      "not_finite"
    ]);
    quotelessJson = (obj) => {
      const json = JSON.stringify(obj, null, 2);
      return json.replace(/"([^"]+)":/g, "$1:");
    };
    ZodError = class _ZodError extends Error {
      get errors() {
        return this.issues;
      }
      constructor(issues) {
        super();
        this.issues = [];
        this.addIssue = (sub) => {
          this.issues = [...this.issues, sub];
        };
        this.addIssues = (subs = []) => {
          this.issues = [...this.issues, ...subs];
        };
        const actualProto = new.target.prototype;
        if (Object.setPrototypeOf) {
          Object.setPrototypeOf(this, actualProto);
        } else {
          this.__proto__ = actualProto;
        }
        this.name = "ZodError";
        this.issues = issues;
      }
      format(_mapper) {
        const mapper = _mapper || function(issue) {
          return issue.message;
        };
        const fieldErrors = { _errors: [] };
        const processError = (error) => {
          for (const issue of error.issues) {
            if (issue.code === "invalid_union") {
              issue.unionErrors.map(processError);
            } else if (issue.code === "invalid_return_type") {
              processError(issue.returnTypeError);
            } else if (issue.code === "invalid_arguments") {
              processError(issue.argumentsError);
            } else if (issue.path.length === 0) {
              fieldErrors._errors.push(mapper(issue));
            } else {
              let curr = fieldErrors;
              let i = 0;
              while (i < issue.path.length) {
                const el = issue.path[i];
                const terminal = i === issue.path.length - 1;
                if (!terminal) {
                  curr[el] = curr[el] || { _errors: [] };
                } else {
                  curr[el] = curr[el] || { _errors: [] };
                  curr[el]._errors.push(mapper(issue));
                }
                curr = curr[el];
                i++;
              }
            }
          }
        };
        processError(this);
        return fieldErrors;
      }
      static assert(value) {
        if (!(value instanceof _ZodError)) {
          throw new Error(`Not a ZodError: ${value}`);
        }
      }
      toString() {
        return this.message;
      }
      get message() {
        return JSON.stringify(this.issues, util.jsonStringifyReplacer, 2);
      }
      get isEmpty() {
        return this.issues.length === 0;
      }
      flatten(mapper = (issue) => issue.message) {
        const fieldErrors = {};
        const formErrors = [];
        for (const sub of this.issues) {
          if (sub.path.length > 0) {
            fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
            fieldErrors[sub.path[0]].push(mapper(sub));
          } else {
            formErrors.push(mapper(sub));
          }
        }
        return { formErrors, fieldErrors };
      }
      get formErrors() {
        return this.flatten();
      }
    };
    ZodError.create = (issues) => {
      const error = new ZodError(issues);
      return error;
    };
  }
});

// node_modules/zod/dist/esm/v3/locales/en.js
var errorMap, en_default;
var init_en = __esm({
  "node_modules/zod/dist/esm/v3/locales/en.js"() {
    init_ZodError();
    init_util();
    errorMap = (issue, _ctx) => {
      let message;
      switch (issue.code) {
        case ZodIssueCode.invalid_type:
          if (issue.received === ZodParsedType.undefined) {
            message = "Required";
          } else {
            message = `Expected ${issue.expected}, received ${issue.received}`;
          }
          break;
        case ZodIssueCode.invalid_literal:
          message = `Invalid literal value, expected ${JSON.stringify(issue.expected, util.jsonStringifyReplacer)}`;
          break;
        case ZodIssueCode.unrecognized_keys:
          message = `Unrecognized key(s) in object: ${util.joinValues(issue.keys, ", ")}`;
          break;
        case ZodIssueCode.invalid_union:
          message = `Invalid input`;
          break;
        case ZodIssueCode.invalid_union_discriminator:
          message = `Invalid discriminator value. Expected ${util.joinValues(issue.options)}`;
          break;
        case ZodIssueCode.invalid_enum_value:
          message = `Invalid enum value. Expected ${util.joinValues(issue.options)}, received '${issue.received}'`;
          break;
        case ZodIssueCode.invalid_arguments:
          message = `Invalid function arguments`;
          break;
        case ZodIssueCode.invalid_return_type:
          message = `Invalid function return type`;
          break;
        case ZodIssueCode.invalid_date:
          message = `Invalid date`;
          break;
        case ZodIssueCode.invalid_string:
          if (typeof issue.validation === "object") {
            if ("includes" in issue.validation) {
              message = `Invalid input: must include "${issue.validation.includes}"`;
              if (typeof issue.validation.position === "number") {
                message = `${message} at one or more positions greater than or equal to ${issue.validation.position}`;
              }
            } else if ("startsWith" in issue.validation) {
              message = `Invalid input: must start with "${issue.validation.startsWith}"`;
            } else if ("endsWith" in issue.validation) {
              message = `Invalid input: must end with "${issue.validation.endsWith}"`;
            } else {
              util.assertNever(issue.validation);
            }
          } else if (issue.validation !== "regex") {
            message = `Invalid ${issue.validation}`;
          } else {
            message = "Invalid";
          }
          break;
        case ZodIssueCode.too_small:
          if (issue.type === "array")
            message = `Array must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `more than`} ${issue.minimum} element(s)`;
          else if (issue.type === "string")
            message = `String must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `over`} ${issue.minimum} character(s)`;
          else if (issue.type === "number")
            message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
          else if (issue.type === "date")
            message = `Date must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(issue.minimum))}`;
          else
            message = "Invalid input";
          break;
        case ZodIssueCode.too_big:
          if (issue.type === "array")
            message = `Array must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `less than`} ${issue.maximum} element(s)`;
          else if (issue.type === "string")
            message = `String must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `under`} ${issue.maximum} character(s)`;
          else if (issue.type === "number")
            message = `Number must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
          else if (issue.type === "bigint")
            message = `BigInt must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
          else if (issue.type === "date")
            message = `Date must be ${issue.exact ? `exactly` : issue.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(issue.maximum))}`;
          else
            message = "Invalid input";
          break;
        case ZodIssueCode.custom:
          message = `Invalid input`;
          break;
        case ZodIssueCode.invalid_intersection_types:
          message = `Intersection results could not be merged`;
          break;
        case ZodIssueCode.not_multiple_of:
          message = `Number must be a multiple of ${issue.multipleOf}`;
          break;
        case ZodIssueCode.not_finite:
          message = "Number must be finite";
          break;
        default:
          message = _ctx.defaultError;
          util.assertNever(issue);
      }
      return { message };
    };
    en_default = errorMap;
  }
});

// node_modules/zod/dist/esm/v3/errors.js
function setErrorMap(map) {
  overrideErrorMap = map;
}
function getErrorMap() {
  return overrideErrorMap;
}
var overrideErrorMap;
var init_errors = __esm({
  "node_modules/zod/dist/esm/v3/errors.js"() {
    init_en();
    overrideErrorMap = en_default;
  }
});

// node_modules/zod/dist/esm/v3/helpers/parseUtil.js
function addIssueToContext(ctx, issueData) {
  const overrideMap = getErrorMap();
  const issue = makeIssue({
    issueData,
    data: ctx.data,
    path: ctx.path,
    errorMaps: [
      ctx.common.contextualErrorMap,
      // contextual error map is first priority
      ctx.schemaErrorMap,
      // then schema-bound map if available
      overrideMap,
      // then global override map
      overrideMap === en_default ? void 0 : en_default
      // then global default map
    ].filter((x) => !!x)
  });
  ctx.common.issues.push(issue);
}
var makeIssue, EMPTY_PATH, ParseStatus, INVALID, DIRTY, OK, isAborted, isDirty, isValid, isAsync;
var init_parseUtil = __esm({
  "node_modules/zod/dist/esm/v3/helpers/parseUtil.js"() {
    init_errors();
    init_en();
    makeIssue = (params) => {
      const { data, path, errorMaps, issueData } = params;
      const fullPath = [...path, ...issueData.path || []];
      const fullIssue = {
        ...issueData,
        path: fullPath
      };
      if (issueData.message !== void 0) {
        return {
          ...issueData,
          path: fullPath,
          message: issueData.message
        };
      }
      let errorMessage = "";
      const maps = errorMaps.filter((m) => !!m).slice().reverse();
      for (const map of maps) {
        errorMessage = map(fullIssue, { data, defaultError: errorMessage }).message;
      }
      return {
        ...issueData,
        path: fullPath,
        message: errorMessage
      };
    };
    EMPTY_PATH = [];
    ParseStatus = class _ParseStatus {
      constructor() {
        this.value = "valid";
      }
      dirty() {
        if (this.value === "valid")
          this.value = "dirty";
      }
      abort() {
        if (this.value !== "aborted")
          this.value = "aborted";
      }
      static mergeArray(status, results) {
        const arrayValue = [];
        for (const s of results) {
          if (s.status === "aborted")
            return INVALID;
          if (s.status === "dirty")
            status.dirty();
          arrayValue.push(s.value);
        }
        return { status: status.value, value: arrayValue };
      }
      static async mergeObjectAsync(status, pairs) {
        const syncPairs = [];
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          syncPairs.push({
            key,
            value
          });
        }
        return _ParseStatus.mergeObjectSync(status, syncPairs);
      }
      static mergeObjectSync(status, pairs) {
        const finalObject = {};
        for (const pair of pairs) {
          const { key, value } = pair;
          if (key.status === "aborted")
            return INVALID;
          if (value.status === "aborted")
            return INVALID;
          if (key.status === "dirty")
            status.dirty();
          if (value.status === "dirty")
            status.dirty();
          if (key.value !== "__proto__" && (typeof value.value !== "undefined" || pair.alwaysSet)) {
            finalObject[key.value] = value.value;
          }
        }
        return { status: status.value, value: finalObject };
      }
    };
    INVALID = Object.freeze({
      status: "aborted"
    });
    DIRTY = (value) => ({ status: "dirty", value });
    OK = (value) => ({ status: "valid", value });
    isAborted = (x) => x.status === "aborted";
    isDirty = (x) => x.status === "dirty";
    isValid = (x) => x.status === "valid";
    isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;
  }
});

// node_modules/zod/dist/esm/v3/helpers/typeAliases.js
var init_typeAliases = __esm({
  "node_modules/zod/dist/esm/v3/helpers/typeAliases.js"() {
  }
});

// node_modules/zod/dist/esm/v3/helpers/errorUtil.js
var errorUtil;
var init_errorUtil = __esm({
  "node_modules/zod/dist/esm/v3/helpers/errorUtil.js"() {
    (function(errorUtil2) {
      errorUtil2.errToObj = (message) => typeof message === "string" ? { message } : message || {};
      errorUtil2.toString = (message) => typeof message === "string" ? message : message?.message;
    })(errorUtil || (errorUtil = {}));
  }
});

// node_modules/zod/dist/esm/v3/types.js
function processCreateParams(params) {
  if (!params)
    return {};
  const { errorMap: errorMap2, invalid_type_error, required_error, description } = params;
  if (errorMap2 && (invalid_type_error || required_error)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (errorMap2)
    return { errorMap: errorMap2, description };
  const customMap = (iss, ctx) => {
    const { message } = params;
    if (iss.code === "invalid_enum_value") {
      return { message: message ?? ctx.defaultError };
    }
    if (typeof ctx.data === "undefined") {
      return { message: message ?? required_error ?? ctx.defaultError };
    }
    if (iss.code !== "invalid_type")
      return { message: ctx.defaultError };
    return { message: message ?? invalid_type_error ?? ctx.defaultError };
  };
  return { errorMap: customMap, description };
}
function timeRegexSource(args) {
  let secondsRegexSource = `[0-5]\\d`;
  if (args.precision) {
    secondsRegexSource = `${secondsRegexSource}\\.\\d{${args.precision}}`;
  } else if (args.precision == null) {
    secondsRegexSource = `${secondsRegexSource}(\\.\\d+)?`;
  }
  const secondsQuantifier = args.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${secondsRegexSource})${secondsQuantifier}`;
}
function timeRegex(args) {
  return new RegExp(`^${timeRegexSource(args)}$`);
}
function datetimeRegex(args) {
  let regex = `${dateRegexSource}T${timeRegexSource(args)}`;
  const opts = [];
  opts.push(args.local ? `Z?` : `Z`);
  if (args.offset)
    opts.push(`([+-]\\d{2}:?\\d{2})`);
  regex = `${regex}(${opts.join("|")})`;
  return new RegExp(`^${regex}$`);
}
function isValidIP(ip, version) {
  if ((version === "v4" || !version) && ipv4Regex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6Regex.test(ip)) {
    return true;
  }
  return false;
}
function isValidJWT(jwt, alg) {
  if (!jwtRegex.test(jwt))
    return false;
  try {
    const [header] = jwt.split(".");
    const base64 = header.replace(/-/g, "+").replace(/_/g, "/").padEnd(header.length + (4 - header.length % 4) % 4, "=");
    const decoded = JSON.parse(atob(base64));
    if (typeof decoded !== "object" || decoded === null)
      return false;
    if ("typ" in decoded && decoded?.typ !== "JWT")
      return false;
    if (!decoded.alg)
      return false;
    if (alg && decoded.alg !== alg)
      return false;
    return true;
  } catch {
    return false;
  }
}
function isValidCidr(ip, version) {
  if ((version === "v4" || !version) && ipv4CidrRegex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6CidrRegex.test(ip)) {
    return true;
  }
  return false;
}
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / 10 ** decCount;
}
function deepPartialify(schema) {
  if (schema instanceof ZodObject) {
    const newShape = {};
    for (const key in schema.shape) {
      const fieldSchema = schema.shape[key];
      newShape[key] = ZodOptional.create(deepPartialify(fieldSchema));
    }
    return new ZodObject({
      ...schema._def,
      shape: () => newShape
    });
  } else if (schema instanceof ZodArray) {
    return new ZodArray({
      ...schema._def,
      type: deepPartialify(schema.element)
    });
  } else if (schema instanceof ZodOptional) {
    return ZodOptional.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodNullable) {
    return ZodNullable.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodTuple) {
    return ZodTuple.create(schema.items.map((item) => deepPartialify(item)));
  } else {
    return schema;
  }
}
function mergeValues(a, b) {
  const aType = getParsedType(a);
  const bType = getParsedType(b);
  if (a === b) {
    return { valid: true, data: a };
  } else if (aType === ZodParsedType.object && bType === ZodParsedType.object) {
    const bKeys = util.objectKeys(b);
    const sharedKeys = util.objectKeys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  } else if (aType === ZodParsedType.array && bType === ZodParsedType.array) {
    if (a.length !== b.length) {
      return { valid: false };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  } else if (aType === ZodParsedType.date && bType === ZodParsedType.date && +a === +b) {
    return { valid: true, data: a };
  } else {
    return { valid: false };
  }
}
function createZodEnum(values, params) {
  return new ZodEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodEnum,
    ...processCreateParams(params)
  });
}
function cleanParams(params, data) {
  const p = typeof params === "function" ? params(data) : typeof params === "string" ? { message: params } : params;
  const p2 = typeof p === "string" ? { message: p } : p;
  return p2;
}
function custom(check, _params = {}, fatal) {
  if (check)
    return ZodAny.create().superRefine((data, ctx) => {
      const r = check(data);
      if (r instanceof Promise) {
        return r.then((r2) => {
          if (!r2) {
            const params = cleanParams(_params, data);
            const _fatal = params.fatal ?? fatal ?? true;
            ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
          }
        });
      }
      if (!r) {
        const params = cleanParams(_params, data);
        const _fatal = params.fatal ?? fatal ?? true;
        ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
      }
      return;
    });
  return ZodAny.create();
}
var ParseInputLazyPath, handleResult, ZodType, cuidRegex, cuid2Regex, ulidRegex, uuidRegex, nanoidRegex, jwtRegex, durationRegex, emailRegex, _emojiRegex, emojiRegex, ipv4Regex, ipv4CidrRegex, ipv6Regex, ipv6CidrRegex, base64Regex, base64urlRegex, dateRegexSource, dateRegex, ZodString, ZodNumber, ZodBigInt, ZodBoolean, ZodDate, ZodSymbol, ZodUndefined, ZodNull, ZodAny, ZodUnknown, ZodNever, ZodVoid, ZodArray, ZodObject, ZodUnion, getDiscriminator, ZodDiscriminatedUnion, ZodIntersection, ZodTuple, ZodRecord, ZodMap, ZodSet, ZodFunction, ZodLazy, ZodLiteral, ZodEnum, ZodNativeEnum, ZodPromise, ZodEffects, ZodOptional, ZodNullable, ZodDefault, ZodCatch, ZodNaN, BRAND, ZodBranded, ZodPipeline, ZodReadonly, late, ZodFirstPartyTypeKind, instanceOfType, stringType, numberType, nanType, bigIntType, booleanType, dateType, symbolType, undefinedType, nullType, anyType, unknownType, neverType, voidType, arrayType, objectType, strictObjectType, unionType, discriminatedUnionType, intersectionType, tupleType, recordType, mapType, setType, functionType, lazyType, literalType, enumType, nativeEnumType, promiseType, effectsType, optionalType, nullableType, preprocessType, pipelineType, ostring, onumber, oboolean, coerce, NEVER;
var init_types = __esm({
  "node_modules/zod/dist/esm/v3/types.js"() {
    init_ZodError();
    init_errors();
    init_errorUtil();
    init_parseUtil();
    init_util();
    ParseInputLazyPath = class {
      constructor(parent, value, path, key) {
        this._cachedPath = [];
        this.parent = parent;
        this.data = value;
        this._path = path;
        this._key = key;
      }
      get path() {
        if (!this._cachedPath.length) {
          if (Array.isArray(this._key)) {
            this._cachedPath.push(...this._path, ...this._key);
          } else {
            this._cachedPath.push(...this._path, this._key);
          }
        }
        return this._cachedPath;
      }
    };
    handleResult = (ctx, result) => {
      if (isValid(result)) {
        return { success: true, data: result.value };
      } else {
        if (!ctx.common.issues.length) {
          throw new Error("Validation failed but no issues detected.");
        }
        return {
          success: false,
          get error() {
            if (this._error)
              return this._error;
            const error = new ZodError(ctx.common.issues);
            this._error = error;
            return this._error;
          }
        };
      }
    };
    ZodType = class {
      get description() {
        return this._def.description;
      }
      _getType(input) {
        return getParsedType(input.data);
      }
      _getOrReturnCtx(input, ctx) {
        return ctx || {
          common: input.parent.common,
          data: input.data,
          parsedType: getParsedType(input.data),
          schemaErrorMap: this._def.errorMap,
          path: input.path,
          parent: input.parent
        };
      }
      _processInputParams(input) {
        return {
          status: new ParseStatus(),
          ctx: {
            common: input.parent.common,
            data: input.data,
            parsedType: getParsedType(input.data),
            schemaErrorMap: this._def.errorMap,
            path: input.path,
            parent: input.parent
          }
        };
      }
      _parseSync(input) {
        const result = this._parse(input);
        if (isAsync(result)) {
          throw new Error("Synchronous parse encountered promise.");
        }
        return result;
      }
      _parseAsync(input) {
        const result = this._parse(input);
        return Promise.resolve(result);
      }
      parse(data, params) {
        const result = this.safeParse(data, params);
        if (result.success)
          return result.data;
        throw result.error;
      }
      safeParse(data, params) {
        const ctx = {
          common: {
            issues: [],
            async: params?.async ?? false,
            contextualErrorMap: params?.errorMap
          },
          path: params?.path || [],
          schemaErrorMap: this._def.errorMap,
          parent: null,
          data,
          parsedType: getParsedType(data)
        };
        const result = this._parseSync({ data, path: ctx.path, parent: ctx });
        return handleResult(ctx, result);
      }
      "~validate"(data) {
        const ctx = {
          common: {
            issues: [],
            async: !!this["~standard"].async
          },
          path: [],
          schemaErrorMap: this._def.errorMap,
          parent: null,
          data,
          parsedType: getParsedType(data)
        };
        if (!this["~standard"].async) {
          try {
            const result = this._parseSync({ data, path: [], parent: ctx });
            return isValid(result) ? {
              value: result.value
            } : {
              issues: ctx.common.issues
            };
          } catch (err) {
            if (err?.message?.toLowerCase()?.includes("encountered")) {
              this["~standard"].async = true;
            }
            ctx.common = {
              issues: [],
              async: true
            };
          }
        }
        return this._parseAsync({ data, path: [], parent: ctx }).then((result) => isValid(result) ? {
          value: result.value
        } : {
          issues: ctx.common.issues
        });
      }
      async parseAsync(data, params) {
        const result = await this.safeParseAsync(data, params);
        if (result.success)
          return result.data;
        throw result.error;
      }
      async safeParseAsync(data, params) {
        const ctx = {
          common: {
            issues: [],
            contextualErrorMap: params?.errorMap,
            async: true
          },
          path: params?.path || [],
          schemaErrorMap: this._def.errorMap,
          parent: null,
          data,
          parsedType: getParsedType(data)
        };
        const maybeAsyncResult = this._parse({ data, path: ctx.path, parent: ctx });
        const result = await (isAsync(maybeAsyncResult) ? maybeAsyncResult : Promise.resolve(maybeAsyncResult));
        return handleResult(ctx, result);
      }
      refine(check, message) {
        const getIssueProperties = (val) => {
          if (typeof message === "string" || typeof message === "undefined") {
            return { message };
          } else if (typeof message === "function") {
            return message(val);
          } else {
            return message;
          }
        };
        return this._refinement((val, ctx) => {
          const result = check(val);
          const setError = () => ctx.addIssue({
            code: ZodIssueCode.custom,
            ...getIssueProperties(val)
          });
          if (typeof Promise !== "undefined" && result instanceof Promise) {
            return result.then((data) => {
              if (!data) {
                setError();
                return false;
              } else {
                return true;
              }
            });
          }
          if (!result) {
            setError();
            return false;
          } else {
            return true;
          }
        });
      }
      refinement(check, refinementData) {
        return this._refinement((val, ctx) => {
          if (!check(val)) {
            ctx.addIssue(typeof refinementData === "function" ? refinementData(val, ctx) : refinementData);
            return false;
          } else {
            return true;
          }
        });
      }
      _refinement(refinement) {
        return new ZodEffects({
          schema: this,
          typeName: ZodFirstPartyTypeKind.ZodEffects,
          effect: { type: "refinement", refinement }
        });
      }
      superRefine(refinement) {
        return this._refinement(refinement);
      }
      constructor(def) {
        this.spa = this.safeParseAsync;
        this._def = def;
        this.parse = this.parse.bind(this);
        this.safeParse = this.safeParse.bind(this);
        this.parseAsync = this.parseAsync.bind(this);
        this.safeParseAsync = this.safeParseAsync.bind(this);
        this.spa = this.spa.bind(this);
        this.refine = this.refine.bind(this);
        this.refinement = this.refinement.bind(this);
        this.superRefine = this.superRefine.bind(this);
        this.optional = this.optional.bind(this);
        this.nullable = this.nullable.bind(this);
        this.nullish = this.nullish.bind(this);
        this.array = this.array.bind(this);
        this.promise = this.promise.bind(this);
        this.or = this.or.bind(this);
        this.and = this.and.bind(this);
        this.transform = this.transform.bind(this);
        this.brand = this.brand.bind(this);
        this.default = this.default.bind(this);
        this.catch = this.catch.bind(this);
        this.describe = this.describe.bind(this);
        this.pipe = this.pipe.bind(this);
        this.readonly = this.readonly.bind(this);
        this.isNullable = this.isNullable.bind(this);
        this.isOptional = this.isOptional.bind(this);
        this["~standard"] = {
          version: 1,
          vendor: "zod",
          validate: (data) => this["~validate"](data)
        };
      }
      optional() {
        return ZodOptional.create(this, this._def);
      }
      nullable() {
        return ZodNullable.create(this, this._def);
      }
      nullish() {
        return this.nullable().optional();
      }
      array() {
        return ZodArray.create(this);
      }
      promise() {
        return ZodPromise.create(this, this._def);
      }
      or(option) {
        return ZodUnion.create([this, option], this._def);
      }
      and(incoming) {
        return ZodIntersection.create(this, incoming, this._def);
      }
      transform(transform) {
        return new ZodEffects({
          ...processCreateParams(this._def),
          schema: this,
          typeName: ZodFirstPartyTypeKind.ZodEffects,
          effect: { type: "transform", transform }
        });
      }
      default(def) {
        const defaultValueFunc = typeof def === "function" ? def : () => def;
        return new ZodDefault({
          ...processCreateParams(this._def),
          innerType: this,
          defaultValue: defaultValueFunc,
          typeName: ZodFirstPartyTypeKind.ZodDefault
        });
      }
      brand() {
        return new ZodBranded({
          typeName: ZodFirstPartyTypeKind.ZodBranded,
          type: this,
          ...processCreateParams(this._def)
        });
      }
      catch(def) {
        const catchValueFunc = typeof def === "function" ? def : () => def;
        return new ZodCatch({
          ...processCreateParams(this._def),
          innerType: this,
          catchValue: catchValueFunc,
          typeName: ZodFirstPartyTypeKind.ZodCatch
        });
      }
      describe(description) {
        const This = this.constructor;
        return new This({
          ...this._def,
          description
        });
      }
      pipe(target) {
        return ZodPipeline.create(this, target);
      }
      readonly() {
        return ZodReadonly.create(this);
      }
      isOptional() {
        return this.safeParse(void 0).success;
      }
      isNullable() {
        return this.safeParse(null).success;
      }
    };
    cuidRegex = /^c[^\s-]{8,}$/i;
    cuid2Regex = /^[0-9a-z]+$/;
    ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
    uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
    nanoidRegex = /^[a-z0-9_-]{21}$/i;
    jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
    durationRegex = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
    emailRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
    ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
    ipv4CidrRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
    ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
    ipv6CidrRegex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
    base64Regex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
    base64urlRegex = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
    dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
    dateRegex = new RegExp(`^${dateRegexSource}$`);
    ZodString = class _ZodString extends ZodType {
      _parse(input) {
        if (this._def.coerce) {
          input.data = String(input.data);
        }
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.string) {
          const ctx2 = this._getOrReturnCtx(input);
          addIssueToContext(ctx2, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.string,
            received: ctx2.parsedType
          });
          return INVALID;
        }
        const status = new ParseStatus();
        let ctx = void 0;
        for (const check of this._def.checks) {
          if (check.kind === "min") {
            if (input.data.length < check.value) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.too_small,
                minimum: check.value,
                type: "string",
                inclusive: true,
                exact: false,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "max") {
            if (input.data.length > check.value) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.too_big,
                maximum: check.value,
                type: "string",
                inclusive: true,
                exact: false,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "length") {
            const tooBig = input.data.length > check.value;
            const tooSmall = input.data.length < check.value;
            if (tooBig || tooSmall) {
              ctx = this._getOrReturnCtx(input, ctx);
              if (tooBig) {
                addIssueToContext(ctx, {
                  code: ZodIssueCode.too_big,
                  maximum: check.value,
                  type: "string",
                  inclusive: true,
                  exact: true,
                  message: check.message
                });
              } else if (tooSmall) {
                addIssueToContext(ctx, {
                  code: ZodIssueCode.too_small,
                  minimum: check.value,
                  type: "string",
                  inclusive: true,
                  exact: true,
                  message: check.message
                });
              }
              status.dirty();
            }
          } else if (check.kind === "email") {
            if (!emailRegex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "email",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "emoji") {
            if (!emojiRegex) {
              emojiRegex = new RegExp(_emojiRegex, "u");
            }
            if (!emojiRegex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "emoji",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "uuid") {
            if (!uuidRegex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "uuid",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "nanoid") {
            if (!nanoidRegex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "nanoid",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "cuid") {
            if (!cuidRegex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "cuid",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "cuid2") {
            if (!cuid2Regex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "cuid2",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "ulid") {
            if (!ulidRegex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "ulid",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "url") {
            try {
              new URL(input.data);
            } catch {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "url",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "regex") {
            check.regex.lastIndex = 0;
            const testResult = check.regex.test(input.data);
            if (!testResult) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "regex",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "trim") {
            input.data = input.data.trim();
          } else if (check.kind === "includes") {
            if (!input.data.includes(check.value, check.position)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.invalid_string,
                validation: { includes: check.value, position: check.position },
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "toLowerCase") {
            input.data = input.data.toLowerCase();
          } else if (check.kind === "toUpperCase") {
            input.data = input.data.toUpperCase();
          } else if (check.kind === "startsWith") {
            if (!input.data.startsWith(check.value)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.invalid_string,
                validation: { startsWith: check.value },
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "endsWith") {
            if (!input.data.endsWith(check.value)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.invalid_string,
                validation: { endsWith: check.value },
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "datetime") {
            const regex = datetimeRegex(check);
            if (!regex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.invalid_string,
                validation: "datetime",
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "date") {
            const regex = dateRegex;
            if (!regex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.invalid_string,
                validation: "date",
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "time") {
            const regex = timeRegex(check);
            if (!regex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.invalid_string,
                validation: "time",
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "duration") {
            if (!durationRegex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "duration",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "ip") {
            if (!isValidIP(input.data, check.version)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "ip",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "jwt") {
            if (!isValidJWT(input.data, check.alg)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "jwt",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "cidr") {
            if (!isValidCidr(input.data, check.version)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "cidr",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "base64") {
            if (!base64Regex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "base64",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "base64url") {
            if (!base64urlRegex.test(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                validation: "base64url",
                code: ZodIssueCode.invalid_string,
                message: check.message
              });
              status.dirty();
            }
          } else {
            util.assertNever(check);
          }
        }
        return { status: status.value, value: input.data };
      }
      _regex(regex, validation, message) {
        return this.refinement((data) => regex.test(data), {
          validation,
          code: ZodIssueCode.invalid_string,
          ...errorUtil.errToObj(message)
        });
      }
      _addCheck(check) {
        return new _ZodString({
          ...this._def,
          checks: [...this._def.checks, check]
        });
      }
      email(message) {
        return this._addCheck({ kind: "email", ...errorUtil.errToObj(message) });
      }
      url(message) {
        return this._addCheck({ kind: "url", ...errorUtil.errToObj(message) });
      }
      emoji(message) {
        return this._addCheck({ kind: "emoji", ...errorUtil.errToObj(message) });
      }
      uuid(message) {
        return this._addCheck({ kind: "uuid", ...errorUtil.errToObj(message) });
      }
      nanoid(message) {
        return this._addCheck({ kind: "nanoid", ...errorUtil.errToObj(message) });
      }
      cuid(message) {
        return this._addCheck({ kind: "cuid", ...errorUtil.errToObj(message) });
      }
      cuid2(message) {
        return this._addCheck({ kind: "cuid2", ...errorUtil.errToObj(message) });
      }
      ulid(message) {
        return this._addCheck({ kind: "ulid", ...errorUtil.errToObj(message) });
      }
      base64(message) {
        return this._addCheck({ kind: "base64", ...errorUtil.errToObj(message) });
      }
      base64url(message) {
        return this._addCheck({
          kind: "base64url",
          ...errorUtil.errToObj(message)
        });
      }
      jwt(options) {
        return this._addCheck({ kind: "jwt", ...errorUtil.errToObj(options) });
      }
      ip(options) {
        return this._addCheck({ kind: "ip", ...errorUtil.errToObj(options) });
      }
      cidr(options) {
        return this._addCheck({ kind: "cidr", ...errorUtil.errToObj(options) });
      }
      datetime(options) {
        if (typeof options === "string") {
          return this._addCheck({
            kind: "datetime",
            precision: null,
            offset: false,
            local: false,
            message: options
          });
        }
        return this._addCheck({
          kind: "datetime",
          precision: typeof options?.precision === "undefined" ? null : options?.precision,
          offset: options?.offset ?? false,
          local: options?.local ?? false,
          ...errorUtil.errToObj(options?.message)
        });
      }
      date(message) {
        return this._addCheck({ kind: "date", message });
      }
      time(options) {
        if (typeof options === "string") {
          return this._addCheck({
            kind: "time",
            precision: null,
            message: options
          });
        }
        return this._addCheck({
          kind: "time",
          precision: typeof options?.precision === "undefined" ? null : options?.precision,
          ...errorUtil.errToObj(options?.message)
        });
      }
      duration(message) {
        return this._addCheck({ kind: "duration", ...errorUtil.errToObj(message) });
      }
      regex(regex, message) {
        return this._addCheck({
          kind: "regex",
          regex,
          ...errorUtil.errToObj(message)
        });
      }
      includes(value, options) {
        return this._addCheck({
          kind: "includes",
          value,
          position: options?.position,
          ...errorUtil.errToObj(options?.message)
        });
      }
      startsWith(value, message) {
        return this._addCheck({
          kind: "startsWith",
          value,
          ...errorUtil.errToObj(message)
        });
      }
      endsWith(value, message) {
        return this._addCheck({
          kind: "endsWith",
          value,
          ...errorUtil.errToObj(message)
        });
      }
      min(minLength, message) {
        return this._addCheck({
          kind: "min",
          value: minLength,
          ...errorUtil.errToObj(message)
        });
      }
      max(maxLength, message) {
        return this._addCheck({
          kind: "max",
          value: maxLength,
          ...errorUtil.errToObj(message)
        });
      }
      length(len, message) {
        return this._addCheck({
          kind: "length",
          value: len,
          ...errorUtil.errToObj(message)
        });
      }
      /**
       * Equivalent to `.min(1)`
       */
      nonempty(message) {
        return this.min(1, errorUtil.errToObj(message));
      }
      trim() {
        return new _ZodString({
          ...this._def,
          checks: [...this._def.checks, { kind: "trim" }]
        });
      }
      toLowerCase() {
        return new _ZodString({
          ...this._def,
          checks: [...this._def.checks, { kind: "toLowerCase" }]
        });
      }
      toUpperCase() {
        return new _ZodString({
          ...this._def,
          checks: [...this._def.checks, { kind: "toUpperCase" }]
        });
      }
      get isDatetime() {
        return !!this._def.checks.find((ch) => ch.kind === "datetime");
      }
      get isDate() {
        return !!this._def.checks.find((ch) => ch.kind === "date");
      }
      get isTime() {
        return !!this._def.checks.find((ch) => ch.kind === "time");
      }
      get isDuration() {
        return !!this._def.checks.find((ch) => ch.kind === "duration");
      }
      get isEmail() {
        return !!this._def.checks.find((ch) => ch.kind === "email");
      }
      get isURL() {
        return !!this._def.checks.find((ch) => ch.kind === "url");
      }
      get isEmoji() {
        return !!this._def.checks.find((ch) => ch.kind === "emoji");
      }
      get isUUID() {
        return !!this._def.checks.find((ch) => ch.kind === "uuid");
      }
      get isNANOID() {
        return !!this._def.checks.find((ch) => ch.kind === "nanoid");
      }
      get isCUID() {
        return !!this._def.checks.find((ch) => ch.kind === "cuid");
      }
      get isCUID2() {
        return !!this._def.checks.find((ch) => ch.kind === "cuid2");
      }
      get isULID() {
        return !!this._def.checks.find((ch) => ch.kind === "ulid");
      }
      get isIP() {
        return !!this._def.checks.find((ch) => ch.kind === "ip");
      }
      get isCIDR() {
        return !!this._def.checks.find((ch) => ch.kind === "cidr");
      }
      get isBase64() {
        return !!this._def.checks.find((ch) => ch.kind === "base64");
      }
      get isBase64url() {
        return !!this._def.checks.find((ch) => ch.kind === "base64url");
      }
      get minLength() {
        let min = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "min") {
            if (min === null || ch.value > min)
              min = ch.value;
          }
        }
        return min;
      }
      get maxLength() {
        let max = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "max") {
            if (max === null || ch.value < max)
              max = ch.value;
          }
        }
        return max;
      }
    };
    ZodString.create = (params) => {
      return new ZodString({
        checks: [],
        typeName: ZodFirstPartyTypeKind.ZodString,
        coerce: params?.coerce ?? false,
        ...processCreateParams(params)
      });
    };
    ZodNumber = class _ZodNumber extends ZodType {
      constructor() {
        super(...arguments);
        this.min = this.gte;
        this.max = this.lte;
        this.step = this.multipleOf;
      }
      _parse(input) {
        if (this._def.coerce) {
          input.data = Number(input.data);
        }
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.number) {
          const ctx2 = this._getOrReturnCtx(input);
          addIssueToContext(ctx2, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.number,
            received: ctx2.parsedType
          });
          return INVALID;
        }
        let ctx = void 0;
        const status = new ParseStatus();
        for (const check of this._def.checks) {
          if (check.kind === "int") {
            if (!util.isInteger(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.invalid_type,
                expected: "integer",
                received: "float",
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "min") {
            const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
            if (tooSmall) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.too_small,
                minimum: check.value,
                type: "number",
                inclusive: check.inclusive,
                exact: false,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "max") {
            const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
            if (tooBig) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.too_big,
                maximum: check.value,
                type: "number",
                inclusive: check.inclusive,
                exact: false,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "multipleOf") {
            if (floatSafeRemainder(input.data, check.value) !== 0) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.not_multiple_of,
                multipleOf: check.value,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "finite") {
            if (!Number.isFinite(input.data)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.not_finite,
                message: check.message
              });
              status.dirty();
            }
          } else {
            util.assertNever(check);
          }
        }
        return { status: status.value, value: input.data };
      }
      gte(value, message) {
        return this.setLimit("min", value, true, errorUtil.toString(message));
      }
      gt(value, message) {
        return this.setLimit("min", value, false, errorUtil.toString(message));
      }
      lte(value, message) {
        return this.setLimit("max", value, true, errorUtil.toString(message));
      }
      lt(value, message) {
        return this.setLimit("max", value, false, errorUtil.toString(message));
      }
      setLimit(kind, value, inclusive, message) {
        return new _ZodNumber({
          ...this._def,
          checks: [
            ...this._def.checks,
            {
              kind,
              value,
              inclusive,
              message: errorUtil.toString(message)
            }
          ]
        });
      }
      _addCheck(check) {
        return new _ZodNumber({
          ...this._def,
          checks: [...this._def.checks, check]
        });
      }
      int(message) {
        return this._addCheck({
          kind: "int",
          message: errorUtil.toString(message)
        });
      }
      positive(message) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: false,
          message: errorUtil.toString(message)
        });
      }
      negative(message) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: false,
          message: errorUtil.toString(message)
        });
      }
      nonpositive(message) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: true,
          message: errorUtil.toString(message)
        });
      }
      nonnegative(message) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: true,
          message: errorUtil.toString(message)
        });
      }
      multipleOf(value, message) {
        return this._addCheck({
          kind: "multipleOf",
          value,
          message: errorUtil.toString(message)
        });
      }
      finite(message) {
        return this._addCheck({
          kind: "finite",
          message: errorUtil.toString(message)
        });
      }
      safe(message) {
        return this._addCheck({
          kind: "min",
          inclusive: true,
          value: Number.MIN_SAFE_INTEGER,
          message: errorUtil.toString(message)
        })._addCheck({
          kind: "max",
          inclusive: true,
          value: Number.MAX_SAFE_INTEGER,
          message: errorUtil.toString(message)
        });
      }
      get minValue() {
        let min = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "min") {
            if (min === null || ch.value > min)
              min = ch.value;
          }
        }
        return min;
      }
      get maxValue() {
        let max = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "max") {
            if (max === null || ch.value < max)
              max = ch.value;
          }
        }
        return max;
      }
      get isInt() {
        return !!this._def.checks.find((ch) => ch.kind === "int" || ch.kind === "multipleOf" && util.isInteger(ch.value));
      }
      get isFinite() {
        let max = null;
        let min = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "finite" || ch.kind === "int" || ch.kind === "multipleOf") {
            return true;
          } else if (ch.kind === "min") {
            if (min === null || ch.value > min)
              min = ch.value;
          } else if (ch.kind === "max") {
            if (max === null || ch.value < max)
              max = ch.value;
          }
        }
        return Number.isFinite(min) && Number.isFinite(max);
      }
    };
    ZodNumber.create = (params) => {
      return new ZodNumber({
        checks: [],
        typeName: ZodFirstPartyTypeKind.ZodNumber,
        coerce: params?.coerce || false,
        ...processCreateParams(params)
      });
    };
    ZodBigInt = class _ZodBigInt extends ZodType {
      constructor() {
        super(...arguments);
        this.min = this.gte;
        this.max = this.lte;
      }
      _parse(input) {
        if (this._def.coerce) {
          try {
            input.data = BigInt(input.data);
          } catch {
            return this._getInvalidInput(input);
          }
        }
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.bigint) {
          return this._getInvalidInput(input);
        }
        let ctx = void 0;
        const status = new ParseStatus();
        for (const check of this._def.checks) {
          if (check.kind === "min") {
            const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
            if (tooSmall) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.too_small,
                type: "bigint",
                minimum: check.value,
                inclusive: check.inclusive,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "max") {
            const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
            if (tooBig) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.too_big,
                type: "bigint",
                maximum: check.value,
                inclusive: check.inclusive,
                message: check.message
              });
              status.dirty();
            }
          } else if (check.kind === "multipleOf") {
            if (input.data % check.value !== BigInt(0)) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.not_multiple_of,
                multipleOf: check.value,
                message: check.message
              });
              status.dirty();
            }
          } else {
            util.assertNever(check);
          }
        }
        return { status: status.value, value: input.data };
      }
      _getInvalidInput(input) {
        const ctx = this._getOrReturnCtx(input);
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_type,
          expected: ZodParsedType.bigint,
          received: ctx.parsedType
        });
        return INVALID;
      }
      gte(value, message) {
        return this.setLimit("min", value, true, errorUtil.toString(message));
      }
      gt(value, message) {
        return this.setLimit("min", value, false, errorUtil.toString(message));
      }
      lte(value, message) {
        return this.setLimit("max", value, true, errorUtil.toString(message));
      }
      lt(value, message) {
        return this.setLimit("max", value, false, errorUtil.toString(message));
      }
      setLimit(kind, value, inclusive, message) {
        return new _ZodBigInt({
          ...this._def,
          checks: [
            ...this._def.checks,
            {
              kind,
              value,
              inclusive,
              message: errorUtil.toString(message)
            }
          ]
        });
      }
      _addCheck(check) {
        return new _ZodBigInt({
          ...this._def,
          checks: [...this._def.checks, check]
        });
      }
      positive(message) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: false,
          message: errorUtil.toString(message)
        });
      }
      negative(message) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: false,
          message: errorUtil.toString(message)
        });
      }
      nonpositive(message) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: true,
          message: errorUtil.toString(message)
        });
      }
      nonnegative(message) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: true,
          message: errorUtil.toString(message)
        });
      }
      multipleOf(value, message) {
        return this._addCheck({
          kind: "multipleOf",
          value,
          message: errorUtil.toString(message)
        });
      }
      get minValue() {
        let min = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "min") {
            if (min === null || ch.value > min)
              min = ch.value;
          }
        }
        return min;
      }
      get maxValue() {
        let max = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "max") {
            if (max === null || ch.value < max)
              max = ch.value;
          }
        }
        return max;
      }
    };
    ZodBigInt.create = (params) => {
      return new ZodBigInt({
        checks: [],
        typeName: ZodFirstPartyTypeKind.ZodBigInt,
        coerce: params?.coerce ?? false,
        ...processCreateParams(params)
      });
    };
    ZodBoolean = class extends ZodType {
      _parse(input) {
        if (this._def.coerce) {
          input.data = Boolean(input.data);
        }
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.boolean) {
          const ctx = this._getOrReturnCtx(input);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.boolean,
            received: ctx.parsedType
          });
          return INVALID;
        }
        return OK(input.data);
      }
    };
    ZodBoolean.create = (params) => {
      return new ZodBoolean({
        typeName: ZodFirstPartyTypeKind.ZodBoolean,
        coerce: params?.coerce || false,
        ...processCreateParams(params)
      });
    };
    ZodDate = class _ZodDate extends ZodType {
      _parse(input) {
        if (this._def.coerce) {
          input.data = new Date(input.data);
        }
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.date) {
          const ctx2 = this._getOrReturnCtx(input);
          addIssueToContext(ctx2, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.date,
            received: ctx2.parsedType
          });
          return INVALID;
        }
        if (Number.isNaN(input.data.getTime())) {
          const ctx2 = this._getOrReturnCtx(input);
          addIssueToContext(ctx2, {
            code: ZodIssueCode.invalid_date
          });
          return INVALID;
        }
        const status = new ParseStatus();
        let ctx = void 0;
        for (const check of this._def.checks) {
          if (check.kind === "min") {
            if (input.data.getTime() < check.value) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.too_small,
                message: check.message,
                inclusive: true,
                exact: false,
                minimum: check.value,
                type: "date"
              });
              status.dirty();
            }
          } else if (check.kind === "max") {
            if (input.data.getTime() > check.value) {
              ctx = this._getOrReturnCtx(input, ctx);
              addIssueToContext(ctx, {
                code: ZodIssueCode.too_big,
                message: check.message,
                inclusive: true,
                exact: false,
                maximum: check.value,
                type: "date"
              });
              status.dirty();
            }
          } else {
            util.assertNever(check);
          }
        }
        return {
          status: status.value,
          value: new Date(input.data.getTime())
        };
      }
      _addCheck(check) {
        return new _ZodDate({
          ...this._def,
          checks: [...this._def.checks, check]
        });
      }
      min(minDate, message) {
        return this._addCheck({
          kind: "min",
          value: minDate.getTime(),
          message: errorUtil.toString(message)
        });
      }
      max(maxDate, message) {
        return this._addCheck({
          kind: "max",
          value: maxDate.getTime(),
          message: errorUtil.toString(message)
        });
      }
      get minDate() {
        let min = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "min") {
            if (min === null || ch.value > min)
              min = ch.value;
          }
        }
        return min != null ? new Date(min) : null;
      }
      get maxDate() {
        let max = null;
        for (const ch of this._def.checks) {
          if (ch.kind === "max") {
            if (max === null || ch.value < max)
              max = ch.value;
          }
        }
        return max != null ? new Date(max) : null;
      }
    };
    ZodDate.create = (params) => {
      return new ZodDate({
        checks: [],
        coerce: params?.coerce || false,
        typeName: ZodFirstPartyTypeKind.ZodDate,
        ...processCreateParams(params)
      });
    };
    ZodSymbol = class extends ZodType {
      _parse(input) {
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.symbol) {
          const ctx = this._getOrReturnCtx(input);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.symbol,
            received: ctx.parsedType
          });
          return INVALID;
        }
        return OK(input.data);
      }
    };
    ZodSymbol.create = (params) => {
      return new ZodSymbol({
        typeName: ZodFirstPartyTypeKind.ZodSymbol,
        ...processCreateParams(params)
      });
    };
    ZodUndefined = class extends ZodType {
      _parse(input) {
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.undefined) {
          const ctx = this._getOrReturnCtx(input);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.undefined,
            received: ctx.parsedType
          });
          return INVALID;
        }
        return OK(input.data);
      }
    };
    ZodUndefined.create = (params) => {
      return new ZodUndefined({
        typeName: ZodFirstPartyTypeKind.ZodUndefined,
        ...processCreateParams(params)
      });
    };
    ZodNull = class extends ZodType {
      _parse(input) {
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.null) {
          const ctx = this._getOrReturnCtx(input);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.null,
            received: ctx.parsedType
          });
          return INVALID;
        }
        return OK(input.data);
      }
    };
    ZodNull.create = (params) => {
      return new ZodNull({
        typeName: ZodFirstPartyTypeKind.ZodNull,
        ...processCreateParams(params)
      });
    };
    ZodAny = class extends ZodType {
      constructor() {
        super(...arguments);
        this._any = true;
      }
      _parse(input) {
        return OK(input.data);
      }
    };
    ZodAny.create = (params) => {
      return new ZodAny({
        typeName: ZodFirstPartyTypeKind.ZodAny,
        ...processCreateParams(params)
      });
    };
    ZodUnknown = class extends ZodType {
      constructor() {
        super(...arguments);
        this._unknown = true;
      }
      _parse(input) {
        return OK(input.data);
      }
    };
    ZodUnknown.create = (params) => {
      return new ZodUnknown({
        typeName: ZodFirstPartyTypeKind.ZodUnknown,
        ...processCreateParams(params)
      });
    };
    ZodNever = class extends ZodType {
      _parse(input) {
        const ctx = this._getOrReturnCtx(input);
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_type,
          expected: ZodParsedType.never,
          received: ctx.parsedType
        });
        return INVALID;
      }
    };
    ZodNever.create = (params) => {
      return new ZodNever({
        typeName: ZodFirstPartyTypeKind.ZodNever,
        ...processCreateParams(params)
      });
    };
    ZodVoid = class extends ZodType {
      _parse(input) {
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.undefined) {
          const ctx = this._getOrReturnCtx(input);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.void,
            received: ctx.parsedType
          });
          return INVALID;
        }
        return OK(input.data);
      }
    };
    ZodVoid.create = (params) => {
      return new ZodVoid({
        typeName: ZodFirstPartyTypeKind.ZodVoid,
        ...processCreateParams(params)
      });
    };
    ZodArray = class _ZodArray extends ZodType {
      _parse(input) {
        const { ctx, status } = this._processInputParams(input);
        const def = this._def;
        if (ctx.parsedType !== ZodParsedType.array) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.array,
            received: ctx.parsedType
          });
          return INVALID;
        }
        if (def.exactLength !== null) {
          const tooBig = ctx.data.length > def.exactLength.value;
          const tooSmall = ctx.data.length < def.exactLength.value;
          if (tooBig || tooSmall) {
            addIssueToContext(ctx, {
              code: tooBig ? ZodIssueCode.too_big : ZodIssueCode.too_small,
              minimum: tooSmall ? def.exactLength.value : void 0,
              maximum: tooBig ? def.exactLength.value : void 0,
              type: "array",
              inclusive: true,
              exact: true,
              message: def.exactLength.message
            });
            status.dirty();
          }
        }
        if (def.minLength !== null) {
          if (ctx.data.length < def.minLength.value) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: def.minLength.value,
              type: "array",
              inclusive: true,
              exact: false,
              message: def.minLength.message
            });
            status.dirty();
          }
        }
        if (def.maxLength !== null) {
          if (ctx.data.length > def.maxLength.value) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: def.maxLength.value,
              type: "array",
              inclusive: true,
              exact: false,
              message: def.maxLength.message
            });
            status.dirty();
          }
        }
        if (ctx.common.async) {
          return Promise.all([...ctx.data].map((item, i) => {
            return def.type._parseAsync(new ParseInputLazyPath(ctx, item, ctx.path, i));
          })).then((result2) => {
            return ParseStatus.mergeArray(status, result2);
          });
        }
        const result = [...ctx.data].map((item, i) => {
          return def.type._parseSync(new ParseInputLazyPath(ctx, item, ctx.path, i));
        });
        return ParseStatus.mergeArray(status, result);
      }
      get element() {
        return this._def.type;
      }
      min(minLength, message) {
        return new _ZodArray({
          ...this._def,
          minLength: { value: minLength, message: errorUtil.toString(message) }
        });
      }
      max(maxLength, message) {
        return new _ZodArray({
          ...this._def,
          maxLength: { value: maxLength, message: errorUtil.toString(message) }
        });
      }
      length(len, message) {
        return new _ZodArray({
          ...this._def,
          exactLength: { value: len, message: errorUtil.toString(message) }
        });
      }
      nonempty(message) {
        return this.min(1, message);
      }
    };
    ZodArray.create = (schema, params) => {
      return new ZodArray({
        type: schema,
        minLength: null,
        maxLength: null,
        exactLength: null,
        typeName: ZodFirstPartyTypeKind.ZodArray,
        ...processCreateParams(params)
      });
    };
    ZodObject = class _ZodObject extends ZodType {
      constructor() {
        super(...arguments);
        this._cached = null;
        this.nonstrict = this.passthrough;
        this.augment = this.extend;
      }
      _getCached() {
        if (this._cached !== null)
          return this._cached;
        const shape = this._def.shape();
        const keys = util.objectKeys(shape);
        this._cached = { shape, keys };
        return this._cached;
      }
      _parse(input) {
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.object) {
          const ctx2 = this._getOrReturnCtx(input);
          addIssueToContext(ctx2, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.object,
            received: ctx2.parsedType
          });
          return INVALID;
        }
        const { status, ctx } = this._processInputParams(input);
        const { shape, keys: shapeKeys } = this._getCached();
        const extraKeys = [];
        if (!(this._def.catchall instanceof ZodNever && this._def.unknownKeys === "strip")) {
          for (const key in ctx.data) {
            if (!shapeKeys.includes(key)) {
              extraKeys.push(key);
            }
          }
        }
        const pairs = [];
        for (const key of shapeKeys) {
          const keyValidator = shape[key];
          const value = ctx.data[key];
          pairs.push({
            key: { status: "valid", value: key },
            value: keyValidator._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)),
            alwaysSet: key in ctx.data
          });
        }
        if (this._def.catchall instanceof ZodNever) {
          const unknownKeys = this._def.unknownKeys;
          if (unknownKeys === "passthrough") {
            for (const key of extraKeys) {
              pairs.push({
                key: { status: "valid", value: key },
                value: { status: "valid", value: ctx.data[key] }
              });
            }
          } else if (unknownKeys === "strict") {
            if (extraKeys.length > 0) {
              addIssueToContext(ctx, {
                code: ZodIssueCode.unrecognized_keys,
                keys: extraKeys
              });
              status.dirty();
            }
          } else if (unknownKeys === "strip") {
          } else {
            throw new Error(`Internal ZodObject error: invalid unknownKeys value.`);
          }
        } else {
          const catchall = this._def.catchall;
          for (const key of extraKeys) {
            const value = ctx.data[key];
            pairs.push({
              key: { status: "valid", value: key },
              value: catchall._parse(
                new ParseInputLazyPath(ctx, value, ctx.path, key)
                //, ctx.child(key), value, getParsedType(value)
              ),
              alwaysSet: key in ctx.data
            });
          }
        }
        if (ctx.common.async) {
          return Promise.resolve().then(async () => {
            const syncPairs = [];
            for (const pair of pairs) {
              const key = await pair.key;
              const value = await pair.value;
              syncPairs.push({
                key,
                value,
                alwaysSet: pair.alwaysSet
              });
            }
            return syncPairs;
          }).then((syncPairs) => {
            return ParseStatus.mergeObjectSync(status, syncPairs);
          });
        } else {
          return ParseStatus.mergeObjectSync(status, pairs);
        }
      }
      get shape() {
        return this._def.shape();
      }
      strict(message) {
        errorUtil.errToObj;
        return new _ZodObject({
          ...this._def,
          unknownKeys: "strict",
          ...message !== void 0 ? {
            errorMap: (issue, ctx) => {
              const defaultError = this._def.errorMap?.(issue, ctx).message ?? ctx.defaultError;
              if (issue.code === "unrecognized_keys")
                return {
                  message: errorUtil.errToObj(message).message ?? defaultError
                };
              return {
                message: defaultError
              };
            }
          } : {}
        });
      }
      strip() {
        return new _ZodObject({
          ...this._def,
          unknownKeys: "strip"
        });
      }
      passthrough() {
        return new _ZodObject({
          ...this._def,
          unknownKeys: "passthrough"
        });
      }
      // const AugmentFactory =
      //   <Def extends ZodObjectDef>(def: Def) =>
      //   <Augmentation extends ZodRawShape>(
      //     augmentation: Augmentation
      //   ): ZodObject<
      //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
      //     Def["unknownKeys"],
      //     Def["catchall"]
      //   > => {
      //     return new ZodObject({
      //       ...def,
      //       shape: () => ({
      //         ...def.shape(),
      //         ...augmentation,
      //       }),
      //     }) as any;
      //   };
      extend(augmentation) {
        return new _ZodObject({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...augmentation
          })
        });
      }
      /**
       * Prior to zod@1.0.12 there was a bug in the
       * inferred type of merged objects. Please
       * upgrade if you are experiencing issues.
       */
      merge(merging) {
        const merged = new _ZodObject({
          unknownKeys: merging._def.unknownKeys,
          catchall: merging._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...merging._def.shape()
          }),
          typeName: ZodFirstPartyTypeKind.ZodObject
        });
        return merged;
      }
      // merge<
      //   Incoming extends AnyZodObject,
      //   Augmentation extends Incoming["shape"],
      //   NewOutput extends {
      //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
      //       ? Augmentation[k]["_output"]
      //       : k extends keyof Output
      //       ? Output[k]
      //       : never;
      //   },
      //   NewInput extends {
      //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
      //       ? Augmentation[k]["_input"]
      //       : k extends keyof Input
      //       ? Input[k]
      //       : never;
      //   }
      // >(
      //   merging: Incoming
      // ): ZodObject<
      //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
      //   Incoming["_def"]["unknownKeys"],
      //   Incoming["_def"]["catchall"],
      //   NewOutput,
      //   NewInput
      // > {
      //   const merged: any = new ZodObject({
      //     unknownKeys: merging._def.unknownKeys,
      //     catchall: merging._def.catchall,
      //     shape: () =>
      //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
      //     typeName: ZodFirstPartyTypeKind.ZodObject,
      //   }) as any;
      //   return merged;
      // }
      setKey(key, schema) {
        return this.augment({ [key]: schema });
      }
      // merge<Incoming extends AnyZodObject>(
      //   merging: Incoming
      // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
      // ZodObject<
      //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
      //   Incoming["_def"]["unknownKeys"],
      //   Incoming["_def"]["catchall"]
      // > {
      //   // const mergedShape = objectUtil.mergeShapes(
      //   //   this._def.shape(),
      //   //   merging._def.shape()
      //   // );
      //   const merged: any = new ZodObject({
      //     unknownKeys: merging._def.unknownKeys,
      //     catchall: merging._def.catchall,
      //     shape: () =>
      //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
      //     typeName: ZodFirstPartyTypeKind.ZodObject,
      //   }) as any;
      //   return merged;
      // }
      catchall(index) {
        return new _ZodObject({
          ...this._def,
          catchall: index
        });
      }
      pick(mask) {
        const shape = {};
        for (const key of util.objectKeys(mask)) {
          if (mask[key] && this.shape[key]) {
            shape[key] = this.shape[key];
          }
        }
        return new _ZodObject({
          ...this._def,
          shape: () => shape
        });
      }
      omit(mask) {
        const shape = {};
        for (const key of util.objectKeys(this.shape)) {
          if (!mask[key]) {
            shape[key] = this.shape[key];
          }
        }
        return new _ZodObject({
          ...this._def,
          shape: () => shape
        });
      }
      /**
       * @deprecated
       */
      deepPartial() {
        return deepPartialify(this);
      }
      partial(mask) {
        const newShape = {};
        for (const key of util.objectKeys(this.shape)) {
          const fieldSchema = this.shape[key];
          if (mask && !mask[key]) {
            newShape[key] = fieldSchema;
          } else {
            newShape[key] = fieldSchema.optional();
          }
        }
        return new _ZodObject({
          ...this._def,
          shape: () => newShape
        });
      }
      required(mask) {
        const newShape = {};
        for (const key of util.objectKeys(this.shape)) {
          if (mask && !mask[key]) {
            newShape[key] = this.shape[key];
          } else {
            const fieldSchema = this.shape[key];
            let newField = fieldSchema;
            while (newField instanceof ZodOptional) {
              newField = newField._def.innerType;
            }
            newShape[key] = newField;
          }
        }
        return new _ZodObject({
          ...this._def,
          shape: () => newShape
        });
      }
      keyof() {
        return createZodEnum(util.objectKeys(this.shape));
      }
    };
    ZodObject.create = (shape, params) => {
      return new ZodObject({
        shape: () => shape,
        unknownKeys: "strip",
        catchall: ZodNever.create(),
        typeName: ZodFirstPartyTypeKind.ZodObject,
        ...processCreateParams(params)
      });
    };
    ZodObject.strictCreate = (shape, params) => {
      return new ZodObject({
        shape: () => shape,
        unknownKeys: "strict",
        catchall: ZodNever.create(),
        typeName: ZodFirstPartyTypeKind.ZodObject,
        ...processCreateParams(params)
      });
    };
    ZodObject.lazycreate = (shape, params) => {
      return new ZodObject({
        shape,
        unknownKeys: "strip",
        catchall: ZodNever.create(),
        typeName: ZodFirstPartyTypeKind.ZodObject,
        ...processCreateParams(params)
      });
    };
    ZodUnion = class extends ZodType {
      _parse(input) {
        const { ctx } = this._processInputParams(input);
        const options = this._def.options;
        function handleResults(results) {
          for (const result of results) {
            if (result.result.status === "valid") {
              return result.result;
            }
          }
          for (const result of results) {
            if (result.result.status === "dirty") {
              ctx.common.issues.push(...result.ctx.common.issues);
              return result.result;
            }
          }
          const unionErrors = results.map((result) => new ZodError(result.ctx.common.issues));
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_union,
            unionErrors
          });
          return INVALID;
        }
        if (ctx.common.async) {
          return Promise.all(options.map(async (option) => {
            const childCtx = {
              ...ctx,
              common: {
                ...ctx.common,
                issues: []
              },
              parent: null
            };
            return {
              result: await option._parseAsync({
                data: ctx.data,
                path: ctx.path,
                parent: childCtx
              }),
              ctx: childCtx
            };
          })).then(handleResults);
        } else {
          let dirty = void 0;
          const issues = [];
          for (const option of options) {
            const childCtx = {
              ...ctx,
              common: {
                ...ctx.common,
                issues: []
              },
              parent: null
            };
            const result = option._parseSync({
              data: ctx.data,
              path: ctx.path,
              parent: childCtx
            });
            if (result.status === "valid") {
              return result;
            } else if (result.status === "dirty" && !dirty) {
              dirty = { result, ctx: childCtx };
            }
            if (childCtx.common.issues.length) {
              issues.push(childCtx.common.issues);
            }
          }
          if (dirty) {
            ctx.common.issues.push(...dirty.ctx.common.issues);
            return dirty.result;
          }
          const unionErrors = issues.map((issues2) => new ZodError(issues2));
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_union,
            unionErrors
          });
          return INVALID;
        }
      }
      get options() {
        return this._def.options;
      }
    };
    ZodUnion.create = (types, params) => {
      return new ZodUnion({
        options: types,
        typeName: ZodFirstPartyTypeKind.ZodUnion,
        ...processCreateParams(params)
      });
    };
    getDiscriminator = (type) => {
      if (type instanceof ZodLazy) {
        return getDiscriminator(type.schema);
      } else if (type instanceof ZodEffects) {
        return getDiscriminator(type.innerType());
      } else if (type instanceof ZodLiteral) {
        return [type.value];
      } else if (type instanceof ZodEnum) {
        return type.options;
      } else if (type instanceof ZodNativeEnum) {
        return util.objectValues(type.enum);
      } else if (type instanceof ZodDefault) {
        return getDiscriminator(type._def.innerType);
      } else if (type instanceof ZodUndefined) {
        return [void 0];
      } else if (type instanceof ZodNull) {
        return [null];
      } else if (type instanceof ZodOptional) {
        return [void 0, ...getDiscriminator(type.unwrap())];
      } else if (type instanceof ZodNullable) {
        return [null, ...getDiscriminator(type.unwrap())];
      } else if (type instanceof ZodBranded) {
        return getDiscriminator(type.unwrap());
      } else if (type instanceof ZodReadonly) {
        return getDiscriminator(type.unwrap());
      } else if (type instanceof ZodCatch) {
        return getDiscriminator(type._def.innerType);
      } else {
        return [];
      }
    };
    ZodDiscriminatedUnion = class _ZodDiscriminatedUnion extends ZodType {
      _parse(input) {
        const { ctx } = this._processInputParams(input);
        if (ctx.parsedType !== ZodParsedType.object) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.object,
            received: ctx.parsedType
          });
          return INVALID;
        }
        const discriminator = this.discriminator;
        const discriminatorValue = ctx.data[discriminator];
        const option = this.optionsMap.get(discriminatorValue);
        if (!option) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_union_discriminator,
            options: Array.from(this.optionsMap.keys()),
            path: [discriminator]
          });
          return INVALID;
        }
        if (ctx.common.async) {
          return option._parseAsync({
            data: ctx.data,
            path: ctx.path,
            parent: ctx
          });
        } else {
          return option._parseSync({
            data: ctx.data,
            path: ctx.path,
            parent: ctx
          });
        }
      }
      get discriminator() {
        return this._def.discriminator;
      }
      get options() {
        return this._def.options;
      }
      get optionsMap() {
        return this._def.optionsMap;
      }
      /**
       * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
       * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
       * have a different value for each object in the union.
       * @param discriminator the name of the discriminator property
       * @param types an array of object schemas
       * @param params
       */
      static create(discriminator, options, params) {
        const optionsMap = /* @__PURE__ */ new Map();
        for (const type of options) {
          const discriminatorValues = getDiscriminator(type.shape[discriminator]);
          if (!discriminatorValues.length) {
            throw new Error(`A discriminator value for key \`${discriminator}\` could not be extracted from all schema options`);
          }
          for (const value of discriminatorValues) {
            if (optionsMap.has(value)) {
              throw new Error(`Discriminator property ${String(discriminator)} has duplicate value ${String(value)}`);
            }
            optionsMap.set(value, type);
          }
        }
        return new _ZodDiscriminatedUnion({
          typeName: ZodFirstPartyTypeKind.ZodDiscriminatedUnion,
          discriminator,
          options,
          optionsMap,
          ...processCreateParams(params)
        });
      }
    };
    ZodIntersection = class extends ZodType {
      _parse(input) {
        const { status, ctx } = this._processInputParams(input);
        const handleParsed = (parsedLeft, parsedRight) => {
          if (isAborted(parsedLeft) || isAborted(parsedRight)) {
            return INVALID;
          }
          const merged = mergeValues(parsedLeft.value, parsedRight.value);
          if (!merged.valid) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.invalid_intersection_types
            });
            return INVALID;
          }
          if (isDirty(parsedLeft) || isDirty(parsedRight)) {
            status.dirty();
          }
          return { status: status.value, value: merged.data };
        };
        if (ctx.common.async) {
          return Promise.all([
            this._def.left._parseAsync({
              data: ctx.data,
              path: ctx.path,
              parent: ctx
            }),
            this._def.right._parseAsync({
              data: ctx.data,
              path: ctx.path,
              parent: ctx
            })
          ]).then(([left, right]) => handleParsed(left, right));
        } else {
          return handleParsed(this._def.left._parseSync({
            data: ctx.data,
            path: ctx.path,
            parent: ctx
          }), this._def.right._parseSync({
            data: ctx.data,
            path: ctx.path,
            parent: ctx
          }));
        }
      }
    };
    ZodIntersection.create = (left, right, params) => {
      return new ZodIntersection({
        left,
        right,
        typeName: ZodFirstPartyTypeKind.ZodIntersection,
        ...processCreateParams(params)
      });
    };
    ZodTuple = class _ZodTuple extends ZodType {
      _parse(input) {
        const { status, ctx } = this._processInputParams(input);
        if (ctx.parsedType !== ZodParsedType.array) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.array,
            received: ctx.parsedType
          });
          return INVALID;
        }
        if (ctx.data.length < this._def.items.length) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: this._def.items.length,
            inclusive: true,
            exact: false,
            type: "array"
          });
          return INVALID;
        }
        const rest = this._def.rest;
        if (!rest && ctx.data.length > this._def.items.length) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: this._def.items.length,
            inclusive: true,
            exact: false,
            type: "array"
          });
          status.dirty();
        }
        const items = [...ctx.data].map((item, itemIndex) => {
          const schema = this._def.items[itemIndex] || this._def.rest;
          if (!schema)
            return null;
          return schema._parse(new ParseInputLazyPath(ctx, item, ctx.path, itemIndex));
        }).filter((x) => !!x);
        if (ctx.common.async) {
          return Promise.all(items).then((results) => {
            return ParseStatus.mergeArray(status, results);
          });
        } else {
          return ParseStatus.mergeArray(status, items);
        }
      }
      get items() {
        return this._def.items;
      }
      rest(rest) {
        return new _ZodTuple({
          ...this._def,
          rest
        });
      }
    };
    ZodTuple.create = (schemas, params) => {
      if (!Array.isArray(schemas)) {
        throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      }
      return new ZodTuple({
        items: schemas,
        typeName: ZodFirstPartyTypeKind.ZodTuple,
        rest: null,
        ...processCreateParams(params)
      });
    };
    ZodRecord = class _ZodRecord extends ZodType {
      get keySchema() {
        return this._def.keyType;
      }
      get valueSchema() {
        return this._def.valueType;
      }
      _parse(input) {
        const { status, ctx } = this._processInputParams(input);
        if (ctx.parsedType !== ZodParsedType.object) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.object,
            received: ctx.parsedType
          });
          return INVALID;
        }
        const pairs = [];
        const keyType = this._def.keyType;
        const valueType = this._def.valueType;
        for (const key in ctx.data) {
          pairs.push({
            key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, key)),
            value: valueType._parse(new ParseInputLazyPath(ctx, ctx.data[key], ctx.path, key)),
            alwaysSet: key in ctx.data
          });
        }
        if (ctx.common.async) {
          return ParseStatus.mergeObjectAsync(status, pairs);
        } else {
          return ParseStatus.mergeObjectSync(status, pairs);
        }
      }
      get element() {
        return this._def.valueType;
      }
      static create(first, second, third) {
        if (second instanceof ZodType) {
          return new _ZodRecord({
            keyType: first,
            valueType: second,
            typeName: ZodFirstPartyTypeKind.ZodRecord,
            ...processCreateParams(third)
          });
        }
        return new _ZodRecord({
          keyType: ZodString.create(),
          valueType: first,
          typeName: ZodFirstPartyTypeKind.ZodRecord,
          ...processCreateParams(second)
        });
      }
    };
    ZodMap = class extends ZodType {
      get keySchema() {
        return this._def.keyType;
      }
      get valueSchema() {
        return this._def.valueType;
      }
      _parse(input) {
        const { status, ctx } = this._processInputParams(input);
        if (ctx.parsedType !== ZodParsedType.map) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.map,
            received: ctx.parsedType
          });
          return INVALID;
        }
        const keyType = this._def.keyType;
        const valueType = this._def.valueType;
        const pairs = [...ctx.data.entries()].map(([key, value], index) => {
          return {
            key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, [index, "key"])),
            value: valueType._parse(new ParseInputLazyPath(ctx, value, ctx.path, [index, "value"]))
          };
        });
        if (ctx.common.async) {
          const finalMap = /* @__PURE__ */ new Map();
          return Promise.resolve().then(async () => {
            for (const pair of pairs) {
              const key = await pair.key;
              const value = await pair.value;
              if (key.status === "aborted" || value.status === "aborted") {
                return INVALID;
              }
              if (key.status === "dirty" || value.status === "dirty") {
                status.dirty();
              }
              finalMap.set(key.value, value.value);
            }
            return { status: status.value, value: finalMap };
          });
        } else {
          const finalMap = /* @__PURE__ */ new Map();
          for (const pair of pairs) {
            const key = pair.key;
            const value = pair.value;
            if (key.status === "aborted" || value.status === "aborted") {
              return INVALID;
            }
            if (key.status === "dirty" || value.status === "dirty") {
              status.dirty();
            }
            finalMap.set(key.value, value.value);
          }
          return { status: status.value, value: finalMap };
        }
      }
    };
    ZodMap.create = (keyType, valueType, params) => {
      return new ZodMap({
        valueType,
        keyType,
        typeName: ZodFirstPartyTypeKind.ZodMap,
        ...processCreateParams(params)
      });
    };
    ZodSet = class _ZodSet extends ZodType {
      _parse(input) {
        const { status, ctx } = this._processInputParams(input);
        if (ctx.parsedType !== ZodParsedType.set) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.set,
            received: ctx.parsedType
          });
          return INVALID;
        }
        const def = this._def;
        if (def.minSize !== null) {
          if (ctx.data.size < def.minSize.value) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: def.minSize.value,
              type: "set",
              inclusive: true,
              exact: false,
              message: def.minSize.message
            });
            status.dirty();
          }
        }
        if (def.maxSize !== null) {
          if (ctx.data.size > def.maxSize.value) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: def.maxSize.value,
              type: "set",
              inclusive: true,
              exact: false,
              message: def.maxSize.message
            });
            status.dirty();
          }
        }
        const valueType = this._def.valueType;
        function finalizeSet(elements2) {
          const parsedSet = /* @__PURE__ */ new Set();
          for (const element of elements2) {
            if (element.status === "aborted")
              return INVALID;
            if (element.status === "dirty")
              status.dirty();
            parsedSet.add(element.value);
          }
          return { status: status.value, value: parsedSet };
        }
        const elements = [...ctx.data.values()].map((item, i) => valueType._parse(new ParseInputLazyPath(ctx, item, ctx.path, i)));
        if (ctx.common.async) {
          return Promise.all(elements).then((elements2) => finalizeSet(elements2));
        } else {
          return finalizeSet(elements);
        }
      }
      min(minSize, message) {
        return new _ZodSet({
          ...this._def,
          minSize: { value: minSize, message: errorUtil.toString(message) }
        });
      }
      max(maxSize, message) {
        return new _ZodSet({
          ...this._def,
          maxSize: { value: maxSize, message: errorUtil.toString(message) }
        });
      }
      size(size, message) {
        return this.min(size, message).max(size, message);
      }
      nonempty(message) {
        return this.min(1, message);
      }
    };
    ZodSet.create = (valueType, params) => {
      return new ZodSet({
        valueType,
        minSize: null,
        maxSize: null,
        typeName: ZodFirstPartyTypeKind.ZodSet,
        ...processCreateParams(params)
      });
    };
    ZodFunction = class _ZodFunction extends ZodType {
      constructor() {
        super(...arguments);
        this.validate = this.implement;
      }
      _parse(input) {
        const { ctx } = this._processInputParams(input);
        if (ctx.parsedType !== ZodParsedType.function) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.function,
            received: ctx.parsedType
          });
          return INVALID;
        }
        function makeArgsIssue(args, error) {
          return makeIssue({
            data: args,
            path: ctx.path,
            errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
            issueData: {
              code: ZodIssueCode.invalid_arguments,
              argumentsError: error
            }
          });
        }
        function makeReturnsIssue(returns, error) {
          return makeIssue({
            data: returns,
            path: ctx.path,
            errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
            issueData: {
              code: ZodIssueCode.invalid_return_type,
              returnTypeError: error
            }
          });
        }
        const params = { errorMap: ctx.common.contextualErrorMap };
        const fn = ctx.data;
        if (this._def.returns instanceof ZodPromise) {
          const me = this;
          return OK(async function(...args) {
            const error = new ZodError([]);
            const parsedArgs = await me._def.args.parseAsync(args, params).catch((e) => {
              error.addIssue(makeArgsIssue(args, e));
              throw error;
            });
            const result = await Reflect.apply(fn, this, parsedArgs);
            const parsedReturns = await me._def.returns._def.type.parseAsync(result, params).catch((e) => {
              error.addIssue(makeReturnsIssue(result, e));
              throw error;
            });
            return parsedReturns;
          });
        } else {
          const me = this;
          return OK(function(...args) {
            const parsedArgs = me._def.args.safeParse(args, params);
            if (!parsedArgs.success) {
              throw new ZodError([makeArgsIssue(args, parsedArgs.error)]);
            }
            const result = Reflect.apply(fn, this, parsedArgs.data);
            const parsedReturns = me._def.returns.safeParse(result, params);
            if (!parsedReturns.success) {
              throw new ZodError([makeReturnsIssue(result, parsedReturns.error)]);
            }
            return parsedReturns.data;
          });
        }
      }
      parameters() {
        return this._def.args;
      }
      returnType() {
        return this._def.returns;
      }
      args(...items) {
        return new _ZodFunction({
          ...this._def,
          args: ZodTuple.create(items).rest(ZodUnknown.create())
        });
      }
      returns(returnType) {
        return new _ZodFunction({
          ...this._def,
          returns: returnType
        });
      }
      implement(func) {
        const validatedFunc = this.parse(func);
        return validatedFunc;
      }
      strictImplement(func) {
        const validatedFunc = this.parse(func);
        return validatedFunc;
      }
      static create(args, returns, params) {
        return new _ZodFunction({
          args: args ? args : ZodTuple.create([]).rest(ZodUnknown.create()),
          returns: returns || ZodUnknown.create(),
          typeName: ZodFirstPartyTypeKind.ZodFunction,
          ...processCreateParams(params)
        });
      }
    };
    ZodLazy = class extends ZodType {
      get schema() {
        return this._def.getter();
      }
      _parse(input) {
        const { ctx } = this._processInputParams(input);
        const lazySchema = this._def.getter();
        return lazySchema._parse({ data: ctx.data, path: ctx.path, parent: ctx });
      }
    };
    ZodLazy.create = (getter, params) => {
      return new ZodLazy({
        getter,
        typeName: ZodFirstPartyTypeKind.ZodLazy,
        ...processCreateParams(params)
      });
    };
    ZodLiteral = class extends ZodType {
      _parse(input) {
        if (input.data !== this._def.value) {
          const ctx = this._getOrReturnCtx(input);
          addIssueToContext(ctx, {
            received: ctx.data,
            code: ZodIssueCode.invalid_literal,
            expected: this._def.value
          });
          return INVALID;
        }
        return { status: "valid", value: input.data };
      }
      get value() {
        return this._def.value;
      }
    };
    ZodLiteral.create = (value, params) => {
      return new ZodLiteral({
        value,
        typeName: ZodFirstPartyTypeKind.ZodLiteral,
        ...processCreateParams(params)
      });
    };
    ZodEnum = class _ZodEnum extends ZodType {
      _parse(input) {
        if (typeof input.data !== "string") {
          const ctx = this._getOrReturnCtx(input);
          const expectedValues = this._def.values;
          addIssueToContext(ctx, {
            expected: util.joinValues(expectedValues),
            received: ctx.parsedType,
            code: ZodIssueCode.invalid_type
          });
          return INVALID;
        }
        if (!this._cache) {
          this._cache = new Set(this._def.values);
        }
        if (!this._cache.has(input.data)) {
          const ctx = this._getOrReturnCtx(input);
          const expectedValues = this._def.values;
          addIssueToContext(ctx, {
            received: ctx.data,
            code: ZodIssueCode.invalid_enum_value,
            options: expectedValues
          });
          return INVALID;
        }
        return OK(input.data);
      }
      get options() {
        return this._def.values;
      }
      get enum() {
        const enumValues = {};
        for (const val of this._def.values) {
          enumValues[val] = val;
        }
        return enumValues;
      }
      get Values() {
        const enumValues = {};
        for (const val of this._def.values) {
          enumValues[val] = val;
        }
        return enumValues;
      }
      get Enum() {
        const enumValues = {};
        for (const val of this._def.values) {
          enumValues[val] = val;
        }
        return enumValues;
      }
      extract(values, newDef = this._def) {
        return _ZodEnum.create(values, {
          ...this._def,
          ...newDef
        });
      }
      exclude(values, newDef = this._def) {
        return _ZodEnum.create(this.options.filter((opt) => !values.includes(opt)), {
          ...this._def,
          ...newDef
        });
      }
    };
    ZodEnum.create = createZodEnum;
    ZodNativeEnum = class extends ZodType {
      _parse(input) {
        const nativeEnumValues = util.getValidEnumValues(this._def.values);
        const ctx = this._getOrReturnCtx(input);
        if (ctx.parsedType !== ZodParsedType.string && ctx.parsedType !== ZodParsedType.number) {
          const expectedValues = util.objectValues(nativeEnumValues);
          addIssueToContext(ctx, {
            expected: util.joinValues(expectedValues),
            received: ctx.parsedType,
            code: ZodIssueCode.invalid_type
          });
          return INVALID;
        }
        if (!this._cache) {
          this._cache = new Set(util.getValidEnumValues(this._def.values));
        }
        if (!this._cache.has(input.data)) {
          const expectedValues = util.objectValues(nativeEnumValues);
          addIssueToContext(ctx, {
            received: ctx.data,
            code: ZodIssueCode.invalid_enum_value,
            options: expectedValues
          });
          return INVALID;
        }
        return OK(input.data);
      }
      get enum() {
        return this._def.values;
      }
    };
    ZodNativeEnum.create = (values, params) => {
      return new ZodNativeEnum({
        values,
        typeName: ZodFirstPartyTypeKind.ZodNativeEnum,
        ...processCreateParams(params)
      });
    };
    ZodPromise = class extends ZodType {
      unwrap() {
        return this._def.type;
      }
      _parse(input) {
        const { ctx } = this._processInputParams(input);
        if (ctx.parsedType !== ZodParsedType.promise && ctx.common.async === false) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.promise,
            received: ctx.parsedType
          });
          return INVALID;
        }
        const promisified = ctx.parsedType === ZodParsedType.promise ? ctx.data : Promise.resolve(ctx.data);
        return OK(promisified.then((data) => {
          return this._def.type.parseAsync(data, {
            path: ctx.path,
            errorMap: ctx.common.contextualErrorMap
          });
        }));
      }
    };
    ZodPromise.create = (schema, params) => {
      return new ZodPromise({
        type: schema,
        typeName: ZodFirstPartyTypeKind.ZodPromise,
        ...processCreateParams(params)
      });
    };
    ZodEffects = class extends ZodType {
      innerType() {
        return this._def.schema;
      }
      sourceType() {
        return this._def.schema._def.typeName === ZodFirstPartyTypeKind.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
      }
      _parse(input) {
        const { status, ctx } = this._processInputParams(input);
        const effect = this._def.effect || null;
        const checkCtx = {
          addIssue: (arg) => {
            addIssueToContext(ctx, arg);
            if (arg.fatal) {
              status.abort();
            } else {
              status.dirty();
            }
          },
          get path() {
            return ctx.path;
          }
        };
        checkCtx.addIssue = checkCtx.addIssue.bind(checkCtx);
        if (effect.type === "preprocess") {
          const processed = effect.transform(ctx.data, checkCtx);
          if (ctx.common.async) {
            return Promise.resolve(processed).then(async (processed2) => {
              if (status.value === "aborted")
                return INVALID;
              const result = await this._def.schema._parseAsync({
                data: processed2,
                path: ctx.path,
                parent: ctx
              });
              if (result.status === "aborted")
                return INVALID;
              if (result.status === "dirty")
                return DIRTY(result.value);
              if (status.value === "dirty")
                return DIRTY(result.value);
              return result;
            });
          } else {
            if (status.value === "aborted")
              return INVALID;
            const result = this._def.schema._parseSync({
              data: processed,
              path: ctx.path,
              parent: ctx
            });
            if (result.status === "aborted")
              return INVALID;
            if (result.status === "dirty")
              return DIRTY(result.value);
            if (status.value === "dirty")
              return DIRTY(result.value);
            return result;
          }
        }
        if (effect.type === "refinement") {
          const executeRefinement = (acc) => {
            const result = effect.refinement(acc, checkCtx);
            if (ctx.common.async) {
              return Promise.resolve(result);
            }
            if (result instanceof Promise) {
              throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            }
            return acc;
          };
          if (ctx.common.async === false) {
            const inner = this._def.schema._parseSync({
              data: ctx.data,
              path: ctx.path,
              parent: ctx
            });
            if (inner.status === "aborted")
              return INVALID;
            if (inner.status === "dirty")
              status.dirty();
            executeRefinement(inner.value);
            return { status: status.value, value: inner.value };
          } else {
            return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((inner) => {
              if (inner.status === "aborted")
                return INVALID;
              if (inner.status === "dirty")
                status.dirty();
              return executeRefinement(inner.value).then(() => {
                return { status: status.value, value: inner.value };
              });
            });
          }
        }
        if (effect.type === "transform") {
          if (ctx.common.async === false) {
            const base = this._def.schema._parseSync({
              data: ctx.data,
              path: ctx.path,
              parent: ctx
            });
            if (!isValid(base))
              return INVALID;
            const result = effect.transform(base.value, checkCtx);
            if (result instanceof Promise) {
              throw new Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);
            }
            return { status: status.value, value: result };
          } else {
            return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((base) => {
              if (!isValid(base))
                return INVALID;
              return Promise.resolve(effect.transform(base.value, checkCtx)).then((result) => ({
                status: status.value,
                value: result
              }));
            });
          }
        }
        util.assertNever(effect);
      }
    };
    ZodEffects.create = (schema, effect, params) => {
      return new ZodEffects({
        schema,
        typeName: ZodFirstPartyTypeKind.ZodEffects,
        effect,
        ...processCreateParams(params)
      });
    };
    ZodEffects.createWithPreprocess = (preprocess, schema, params) => {
      return new ZodEffects({
        schema,
        effect: { type: "preprocess", transform: preprocess },
        typeName: ZodFirstPartyTypeKind.ZodEffects,
        ...processCreateParams(params)
      });
    };
    ZodOptional = class extends ZodType {
      _parse(input) {
        const parsedType = this._getType(input);
        if (parsedType === ZodParsedType.undefined) {
          return OK(void 0);
        }
        return this._def.innerType._parse(input);
      }
      unwrap() {
        return this._def.innerType;
      }
    };
    ZodOptional.create = (type, params) => {
      return new ZodOptional({
        innerType: type,
        typeName: ZodFirstPartyTypeKind.ZodOptional,
        ...processCreateParams(params)
      });
    };
    ZodNullable = class extends ZodType {
      _parse(input) {
        const parsedType = this._getType(input);
        if (parsedType === ZodParsedType.null) {
          return OK(null);
        }
        return this._def.innerType._parse(input);
      }
      unwrap() {
        return this._def.innerType;
      }
    };
    ZodNullable.create = (type, params) => {
      return new ZodNullable({
        innerType: type,
        typeName: ZodFirstPartyTypeKind.ZodNullable,
        ...processCreateParams(params)
      });
    };
    ZodDefault = class extends ZodType {
      _parse(input) {
        const { ctx } = this._processInputParams(input);
        let data = ctx.data;
        if (ctx.parsedType === ZodParsedType.undefined) {
          data = this._def.defaultValue();
        }
        return this._def.innerType._parse({
          data,
          path: ctx.path,
          parent: ctx
        });
      }
      removeDefault() {
        return this._def.innerType;
      }
    };
    ZodDefault.create = (type, params) => {
      return new ZodDefault({
        innerType: type,
        typeName: ZodFirstPartyTypeKind.ZodDefault,
        defaultValue: typeof params.default === "function" ? params.default : () => params.default,
        ...processCreateParams(params)
      });
    };
    ZodCatch = class extends ZodType {
      _parse(input) {
        const { ctx } = this._processInputParams(input);
        const newCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          }
        };
        const result = this._def.innerType._parse({
          data: newCtx.data,
          path: newCtx.path,
          parent: {
            ...newCtx
          }
        });
        if (isAsync(result)) {
          return result.then((result2) => {
            return {
              status: "valid",
              value: result2.status === "valid" ? result2.value : this._def.catchValue({
                get error() {
                  return new ZodError(newCtx.common.issues);
                },
                input: newCtx.data
              })
            };
          });
        } else {
          return {
            status: "valid",
            value: result.status === "valid" ? result.value : this._def.catchValue({
              get error() {
                return new ZodError(newCtx.common.issues);
              },
              input: newCtx.data
            })
          };
        }
      }
      removeCatch() {
        return this._def.innerType;
      }
    };
    ZodCatch.create = (type, params) => {
      return new ZodCatch({
        innerType: type,
        typeName: ZodFirstPartyTypeKind.ZodCatch,
        catchValue: typeof params.catch === "function" ? params.catch : () => params.catch,
        ...processCreateParams(params)
      });
    };
    ZodNaN = class extends ZodType {
      _parse(input) {
        const parsedType = this._getType(input);
        if (parsedType !== ZodParsedType.nan) {
          const ctx = this._getOrReturnCtx(input);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: ZodParsedType.nan,
            received: ctx.parsedType
          });
          return INVALID;
        }
        return { status: "valid", value: input.data };
      }
    };
    ZodNaN.create = (params) => {
      return new ZodNaN({
        typeName: ZodFirstPartyTypeKind.ZodNaN,
        ...processCreateParams(params)
      });
    };
    BRAND = Symbol("zod_brand");
    ZodBranded = class extends ZodType {
      _parse(input) {
        const { ctx } = this._processInputParams(input);
        const data = ctx.data;
        return this._def.type._parse({
          data,
          path: ctx.path,
          parent: ctx
        });
      }
      unwrap() {
        return this._def.type;
      }
    };
    ZodPipeline = class _ZodPipeline extends ZodType {
      _parse(input) {
        const { status, ctx } = this._processInputParams(input);
        if (ctx.common.async) {
          const handleAsync = async () => {
            const inResult = await this._def.in._parseAsync({
              data: ctx.data,
              path: ctx.path,
              parent: ctx
            });
            if (inResult.status === "aborted")
              return INVALID;
            if (inResult.status === "dirty") {
              status.dirty();
              return DIRTY(inResult.value);
            } else {
              return this._def.out._parseAsync({
                data: inResult.value,
                path: ctx.path,
                parent: ctx
              });
            }
          };
          return handleAsync();
        } else {
          const inResult = this._def.in._parseSync({
            data: ctx.data,
            path: ctx.path,
            parent: ctx
          });
          if (inResult.status === "aborted")
            return INVALID;
          if (inResult.status === "dirty") {
            status.dirty();
            return {
              status: "dirty",
              value: inResult.value
            };
          } else {
            return this._def.out._parseSync({
              data: inResult.value,
              path: ctx.path,
              parent: ctx
            });
          }
        }
      }
      static create(a, b) {
        return new _ZodPipeline({
          in: a,
          out: b,
          typeName: ZodFirstPartyTypeKind.ZodPipeline
        });
      }
    };
    ZodReadonly = class extends ZodType {
      _parse(input) {
        const result = this._def.innerType._parse(input);
        const freeze = (data) => {
          if (isValid(data)) {
            data.value = Object.freeze(data.value);
          }
          return data;
        };
        return isAsync(result) ? result.then((data) => freeze(data)) : freeze(result);
      }
      unwrap() {
        return this._def.innerType;
      }
    };
    ZodReadonly.create = (type, params) => {
      return new ZodReadonly({
        innerType: type,
        typeName: ZodFirstPartyTypeKind.ZodReadonly,
        ...processCreateParams(params)
      });
    };
    late = {
      object: ZodObject.lazycreate
    };
    (function(ZodFirstPartyTypeKind2) {
      ZodFirstPartyTypeKind2["ZodString"] = "ZodString";
      ZodFirstPartyTypeKind2["ZodNumber"] = "ZodNumber";
      ZodFirstPartyTypeKind2["ZodNaN"] = "ZodNaN";
      ZodFirstPartyTypeKind2["ZodBigInt"] = "ZodBigInt";
      ZodFirstPartyTypeKind2["ZodBoolean"] = "ZodBoolean";
      ZodFirstPartyTypeKind2["ZodDate"] = "ZodDate";
      ZodFirstPartyTypeKind2["ZodSymbol"] = "ZodSymbol";
      ZodFirstPartyTypeKind2["ZodUndefined"] = "ZodUndefined";
      ZodFirstPartyTypeKind2["ZodNull"] = "ZodNull";
      ZodFirstPartyTypeKind2["ZodAny"] = "ZodAny";
      ZodFirstPartyTypeKind2["ZodUnknown"] = "ZodUnknown";
      ZodFirstPartyTypeKind2["ZodNever"] = "ZodNever";
      ZodFirstPartyTypeKind2["ZodVoid"] = "ZodVoid";
      ZodFirstPartyTypeKind2["ZodArray"] = "ZodArray";
      ZodFirstPartyTypeKind2["ZodObject"] = "ZodObject";
      ZodFirstPartyTypeKind2["ZodUnion"] = "ZodUnion";
      ZodFirstPartyTypeKind2["ZodDiscriminatedUnion"] = "ZodDiscriminatedUnion";
      ZodFirstPartyTypeKind2["ZodIntersection"] = "ZodIntersection";
      ZodFirstPartyTypeKind2["ZodTuple"] = "ZodTuple";
      ZodFirstPartyTypeKind2["ZodRecord"] = "ZodRecord";
      ZodFirstPartyTypeKind2["ZodMap"] = "ZodMap";
      ZodFirstPartyTypeKind2["ZodSet"] = "ZodSet";
      ZodFirstPartyTypeKind2["ZodFunction"] = "ZodFunction";
      ZodFirstPartyTypeKind2["ZodLazy"] = "ZodLazy";
      ZodFirstPartyTypeKind2["ZodLiteral"] = "ZodLiteral";
      ZodFirstPartyTypeKind2["ZodEnum"] = "ZodEnum";
      ZodFirstPartyTypeKind2["ZodEffects"] = "ZodEffects";
      ZodFirstPartyTypeKind2["ZodNativeEnum"] = "ZodNativeEnum";
      ZodFirstPartyTypeKind2["ZodOptional"] = "ZodOptional";
      ZodFirstPartyTypeKind2["ZodNullable"] = "ZodNullable";
      ZodFirstPartyTypeKind2["ZodDefault"] = "ZodDefault";
      ZodFirstPartyTypeKind2["ZodCatch"] = "ZodCatch";
      ZodFirstPartyTypeKind2["ZodPromise"] = "ZodPromise";
      ZodFirstPartyTypeKind2["ZodBranded"] = "ZodBranded";
      ZodFirstPartyTypeKind2["ZodPipeline"] = "ZodPipeline";
      ZodFirstPartyTypeKind2["ZodReadonly"] = "ZodReadonly";
    })(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
    instanceOfType = (cls, params = {
      message: `Input not instance of ${cls.name}`
    }) => custom((data) => data instanceof cls, params);
    stringType = ZodString.create;
    numberType = ZodNumber.create;
    nanType = ZodNaN.create;
    bigIntType = ZodBigInt.create;
    booleanType = ZodBoolean.create;
    dateType = ZodDate.create;
    symbolType = ZodSymbol.create;
    undefinedType = ZodUndefined.create;
    nullType = ZodNull.create;
    anyType = ZodAny.create;
    unknownType = ZodUnknown.create;
    neverType = ZodNever.create;
    voidType = ZodVoid.create;
    arrayType = ZodArray.create;
    objectType = ZodObject.create;
    strictObjectType = ZodObject.strictCreate;
    unionType = ZodUnion.create;
    discriminatedUnionType = ZodDiscriminatedUnion.create;
    intersectionType = ZodIntersection.create;
    tupleType = ZodTuple.create;
    recordType = ZodRecord.create;
    mapType = ZodMap.create;
    setType = ZodSet.create;
    functionType = ZodFunction.create;
    lazyType = ZodLazy.create;
    literalType = ZodLiteral.create;
    enumType = ZodEnum.create;
    nativeEnumType = ZodNativeEnum.create;
    promiseType = ZodPromise.create;
    effectsType = ZodEffects.create;
    optionalType = ZodOptional.create;
    nullableType = ZodNullable.create;
    preprocessType = ZodEffects.createWithPreprocess;
    pipelineType = ZodPipeline.create;
    ostring = () => stringType().optional();
    onumber = () => numberType().optional();
    oboolean = () => booleanType().optional();
    coerce = {
      string: ((arg) => ZodString.create({ ...arg, coerce: true })),
      number: ((arg) => ZodNumber.create({ ...arg, coerce: true })),
      boolean: ((arg) => ZodBoolean.create({
        ...arg,
        coerce: true
      })),
      bigint: ((arg) => ZodBigInt.create({ ...arg, coerce: true })),
      date: ((arg) => ZodDate.create({ ...arg, coerce: true }))
    };
    NEVER = INVALID;
  }
});

// node_modules/zod/dist/esm/v3/external.js
var external_exports = {};
__export(external_exports, {
  BRAND: () => BRAND,
  DIRTY: () => DIRTY,
  EMPTY_PATH: () => EMPTY_PATH,
  INVALID: () => INVALID,
  NEVER: () => NEVER,
  OK: () => OK,
  ParseStatus: () => ParseStatus,
  Schema: () => ZodType,
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBigInt: () => ZodBigInt,
  ZodBoolean: () => ZodBoolean,
  ZodBranded: () => ZodBranded,
  ZodCatch: () => ZodCatch,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodEffects: () => ZodEffects,
  ZodEnum: () => ZodEnum,
  ZodError: () => ZodError,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodFunction: () => ZodFunction,
  ZodIntersection: () => ZodIntersection,
  ZodIssueCode: () => ZodIssueCode,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNativeEnum: () => ZodNativeEnum,
  ZodNever: () => ZodNever,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodParsedType: () => ZodParsedType,
  ZodPipeline: () => ZodPipeline,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRecord: () => ZodRecord,
  ZodSchema: () => ZodType,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodSymbol: () => ZodSymbol,
  ZodTransformer: () => ZodEffects,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  addIssueToContext: () => addIssueToContext,
  any: () => anyType,
  array: () => arrayType,
  bigint: () => bigIntType,
  boolean: () => booleanType,
  coerce: () => coerce,
  custom: () => custom,
  date: () => dateType,
  datetimeRegex: () => datetimeRegex,
  defaultErrorMap: () => en_default,
  discriminatedUnion: () => discriminatedUnionType,
  effect: () => effectsType,
  enum: () => enumType,
  function: () => functionType,
  getErrorMap: () => getErrorMap,
  getParsedType: () => getParsedType,
  instanceof: () => instanceOfType,
  intersection: () => intersectionType,
  isAborted: () => isAborted,
  isAsync: () => isAsync,
  isDirty: () => isDirty,
  isValid: () => isValid,
  late: () => late,
  lazy: () => lazyType,
  literal: () => literalType,
  makeIssue: () => makeIssue,
  map: () => mapType,
  nan: () => nanType,
  nativeEnum: () => nativeEnumType,
  never: () => neverType,
  null: () => nullType,
  nullable: () => nullableType,
  number: () => numberType,
  object: () => objectType,
  objectUtil: () => objectUtil,
  oboolean: () => oboolean,
  onumber: () => onumber,
  optional: () => optionalType,
  ostring: () => ostring,
  pipeline: () => pipelineType,
  preprocess: () => preprocessType,
  promise: () => promiseType,
  quotelessJson: () => quotelessJson,
  record: () => recordType,
  set: () => setType,
  setErrorMap: () => setErrorMap,
  strictObject: () => strictObjectType,
  string: () => stringType,
  symbol: () => symbolType,
  transformer: () => effectsType,
  tuple: () => tupleType,
  undefined: () => undefinedType,
  union: () => unionType,
  unknown: () => unknownType,
  util: () => util,
  void: () => voidType
});
var init_external = __esm({
  "node_modules/zod/dist/esm/v3/external.js"() {
    init_errors();
    init_parseUtil();
    init_typeAliases();
    init_util();
    init_types();
    init_ZodError();
  }
});

// node_modules/zod/dist/esm/v3/index.js
var init_v3 = __esm({
  "node_modules/zod/dist/esm/v3/index.js"() {
    init_external();
    init_external();
  }
});

// node_modules/zod/dist/esm/index.js
var init_esm = __esm({
  "node_modules/zod/dist/esm/index.js"() {
    init_v3();
    init_v3();
  }
});

// src/attio/schemas.ts
function getActiveValue(values) {
  return values?.find((v) => v.active_until === null);
}
function getTextValue(values) {
  const active = getActiveValue(values);
  return active?.value ?? null;
}
var actorSchema, attributeValueSchema, textAttributeSchema, selectAttributeSchema, dateAttributeSchema, attioCompanySchema;
var init_schemas = __esm({
  "src/attio/schemas.ts"() {
    "use strict";
    init_esm();
    actorSchema = external_exports.object({
      type: external_exports.string().nullable(),
      id: external_exports.string().nullable()
    });
    attributeValueSchema = external_exports.object({
      active_from: external_exports.string(),
      active_until: external_exports.string().nullable(),
      created_by_actor: actorSchema,
      attribute_type: external_exports.string()
    });
    textAttributeSchema = attributeValueSchema.extend({
      value: external_exports.string()
    });
    selectAttributeSchema = attributeValueSchema.extend({
      option: external_exports.object({
        id: external_exports.string(),
        title: external_exports.string()
      })
    });
    dateAttributeSchema = attributeValueSchema.extend({
      value: external_exports.string()
      // ISO date string
    });
    attioCompanySchema = external_exports.object({
      id: external_exports.object({
        workspace_id: external_exports.string(),
        object_id: external_exports.string(),
        record_id: external_exports.string()
      }),
      created_at: external_exports.string(),
      values: external_exports.object({
        name: external_exports.array(textAttributeSchema),
        domains: external_exports.array(
          attributeValueSchema.extend({
            domain: external_exports.string(),
            root_domain: external_exports.string()
          })
        ).optional(),
        pws_monitor_id: external_exports.array(textAttributeSchema).optional(),
        pws_monitor_status: external_exports.any().optional(),
        // Skip validation for corrupted legacy data
        pws_last_news_check: external_exports.array(dateAttributeSchema).optional(),
        pws_news_updates: external_exports.array(textAttributeSchema).optional()
      })
    });
  }
});

// src/attio/get-company.server.ts
var get_company_server_exports = {};
__export(get_company_server_exports, {
  default: () => getCompany
});
async function getCompany(recordId) {
  const response = await fetch(`https://api.attio.com/v2/objects/companies/records/${recordId}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${import_server6.ATTIO_API_TOKEN}`,
      "Content-Type": "application/json"
    }
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch company: ${response.statusText}`);
  }
  const json = await response.json();
  return attioCompanySchema.parse(json.data);
}
var import_server6;
var init_get_company_server = __esm({
  "src/attio/get-company.server.ts"() {
    "use strict";
    import_server6 = __toESM(require_server());
    init_schemas();
  }
});

// src/attio/find-company-by-monitor.server.ts
var find_company_by_monitor_server_exports = {};
__export(find_company_by_monitor_server_exports, {
  default: () => findCompanyByMonitor
});
async function findCompanyByMonitor(monitorId) {
  const response = await fetch("https://api.attio.com/v2/objects/companies/records/query", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${import_server7.ATTIO_API_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      limit: 500
    })
  });
  if (!response.ok) {
    throw new Error(`Failed to find company: ${response.statusText}`);
  }
  const json = await response.json();
  if (!json.data || json.data.length === 0) {
    return null;
  }
  for (const companyData of json.data) {
    try {
      const company = attioCompanySchema.parse(companyData);
      const monitorIdsValue = getTextValue(company.values.pws_monitor_id) || "";
      if (!monitorIdsValue) {
        continue;
      }
      const monitorIds = monitorIdsValue.split(",").map((id) => id.trim()).filter(Boolean);
      if (monitorIds.includes(monitorId)) {
        return company;
      }
    } catch (_error) {
    }
  }
  return null;
}
var import_server7;
var init_find_company_by_monitor_server = __esm({
  "src/attio/find-company-by-monitor.server.ts"() {
    "use strict";
    import_server7 = __toESM(require_server());
    init_schemas();
  }
});

// src/attio/ensure-company-attributes.server.ts
var ensure_company_attributes_server_exports = {};
__export(ensure_company_attributes_server_exports, {
  default: () => ensureCompanyAttributes
});
async function ensureCompanyAttributes() {
  const attributes = [
    {
      api_slug: "pws_monitor_id",
      type: "text",
      title: "Parallel Monitor IDs",
      description: "Comma-separated list of active Parallel monitor IDs for this company",
      is_required: false,
      is_unique: false,
      is_multiselect: false,
      config: {}
    },
    {
      api_slug: "pws_monitor_status",
      type: "select",
      title: "Monitor Status",
      description: "Current status of the Parallel monitor",
      is_required: false,
      is_unique: false,
      is_multiselect: false,
      config: {
        options: [
          { title: "none", color: "gray" },
          { title: "active", color: "green" },
          { title: "paused", color: "yellow" },
          { title: "failed", color: "red" }
        ]
      }
    },
    {
      api_slug: "pws_last_news_check",
      type: "date",
      title: "Last News Check",
      description: "Last time the Parallel monitor checked for news",
      is_required: false,
      is_unique: false,
      is_multiselect: false,
      config: {}
    },
    {
      api_slug: "pws_news_updates",
      type: "text",
      title: "News Updates",
      description: "Markdown log of news updates from Parallel monitor",
      is_required: false,
      is_unique: false,
      is_multiselect: false,
      config: {}
    }
  ];
  console.log("Ensuring company attributes exist...");
  for (const attribute of attributes) {
    try {
      const response = await fetch("https://api.attio.com/v2/objects/companies/attributes", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${import_server8.ATTIO_API_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          data: attribute
        })
      });
      if (response.status === 409) {
        console.log(`\u2713 Attribute already exists: ${attribute.api_slug}`);
        const checkResponse = await fetch(
          `https://api.attio.com/v2/objects/companies/attributes/${attribute.api_slug}`,
          {
            headers: {
              Authorization: `Bearer ${import_server8.ATTIO_API_TOKEN}`,
              "Content-Type": "application/json"
            }
          }
        );
        if (checkResponse.ok) {
          const attrData = await checkResponse.json();
          if (attrData.data?.is_archived) {
            console.log(
              `\u26A0\uFE0F  Attribute ${attribute.api_slug} is archived, unarchiving...`
            );
            const unarchiveResponse = await fetch(
              `https://api.attio.com/v2/objects/companies/attributes/${attribute.api_slug}`,
              {
                method: "PATCH",
                headers: {
                  Authorization: `Bearer ${import_server8.ATTIO_API_TOKEN}`,
                  "Content-Type": "application/json"
                },
                body: JSON.stringify({
                  data: {
                    is_archived: false
                  }
                })
              }
            );
            if (unarchiveResponse.ok) {
              console.log(`\u2713 Unarchived attribute: ${attribute.api_slug}`);
            } else {
              console.error(`Failed to unarchive ${attribute.api_slug}`);
            }
          }
        }
        if (attribute.type === "select" && attribute.config?.options) {
          await ensureSelectOptions(attribute.api_slug, attribute.config.options);
        }
        continue;
      }
      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        console.error(`Failed to create attribute ${attribute.api_slug}:`, {
          status: response.status,
          errorBody
        });
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      console.log(`\u2713 Created attribute: ${attribute.api_slug}`);
      if (attribute.type === "select" && attribute.config?.options) {
        await ensureSelectOptions(attribute.api_slug, attribute.config.options);
      }
    } catch (error) {
      console.error(`Failed to create attribute: ${attribute.api_slug}`, {
        error: error instanceof Error ? error.message : String(error)
      });
    }
  }
}
async function ensureSelectOptions(attributeSlug, options) {
  console.log(`Creating select options for ${attributeSlug}...`);
  for (const option of options) {
    try {
      const response = await fetch(
        `https://api.attio.com/v2/objects/companies/attributes/${attributeSlug}/options`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${import_server8.ATTIO_API_TOKEN}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            data: {
              title: option.title
            }
          })
        }
      );
      if (response.status === 409) {
        console.log(`  \u2713 Option already exists: ${option.title}`);
        continue;
      }
      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        console.error(`  Failed to create option ${option.title}:`, {
          status: response.status,
          errorBody
        });
        continue;
      }
      console.log(`  \u2713 Created option: ${option.title}`);
    } catch (error) {
      console.error(`  Failed to create option: ${option.title}`, {
        error: error instanceof Error ? error.message : String(error)
      });
    }
  }
}
var import_server8;
var init_ensure_company_attributes_server = __esm({
  "src/attio/ensure-company-attributes.server.ts"() {
    "use strict";
    import_server8 = __toESM(require_server());
  }
});

// src/attio/create-note.server.ts
var create_note_server_exports = {};
__export(create_note_server_exports, {
  default: () => createNote
});
async function createNote({
  recordId,
  title,
  content
}) {
  console.log("Creating note on company:", {
    recordId,
    title
  });
  try {
    const response = await fetch("https://api.attio.com/v2/notes", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${import_server9.ATTIO_API_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        data: {
          title,
          content,
          parent_object: "companies",
          parent_record_id: recordId
        }
      })
    });
    if (!response.ok) {
      let errorBody;
      try {
        errorBody = await response.json();
      } catch {
        errorBody = { statusText: response.statusText };
      }
      console.error("\u274C Failed to create note:", {
        status: response.status,
        statusText: response.statusText,
        errorBody
      });
      throw new Error(
        `Failed to create note (${response.status}): ${JSON.stringify(errorBody)}`
      );
    }
    console.log("\u2713 Note created successfully");
  } catch (error) {
    console.error("Failed to create note:", error);
    throw error;
  }
}
var import_server9;
var init_create_note_server = __esm({
  "src/attio/create-note.server.ts"() {
    "use strict";
    import_server9 = __toESM(require_server());
  }
});

// src/parallel/monitors/update-monitor.server.ts
var update_monitor_server_exports = {};
__export(update_monitor_server_exports, {
  default: () => updateMonitor
});
async function updateMonitor({
  monitorId,
  query,
  cadence
}) {
  let workspaceConnection;
  try {
    workspaceConnection = (0, import_server10.getWorkspaceConnection)();
  } catch {
  }
  let userConnection;
  try {
    userConnection = (0, import_server10.getUserConnection)();
  } catch {
  }
  const apiKey = workspaceConnection?.value || userConnection?.value || "";
  if (!apiKey) {
    throw new Error("Parallel API key not configured");
  }
  const requestBody = {};
  if (query !== void 0) {
    requestBody.query = query;
  }
  if (cadence !== void 0) {
    requestBody.cadence = cadence;
  }
  try {
    const response = await fetch(`https://api.parallel.ai/v1alpha/monitors/${monitorId}`, {
      method: "PATCH",
      headers: {
        "x-api-key": apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(requestBody)
    });
    if (!response.ok) {
      const errorText = await response.text().catch(() => "Unknown error");
      logError("Failed to update monitor", {
        monitor_id: monitorId,
        status: response.status,
        error: errorText
      });
      throw new Error(`Failed to update monitor: ${response.status} ${errorText}`);
    }
    logInfo("Monitor updated successfully", {
      monitor_id: monitorId,
      updated_fields: Object.keys(requestBody)
    });
  } catch (error) {
    logError("Error updating monitor", {
      monitor_id: monitorId,
      error_msg: error instanceof Error ? error.message : String(error)
    });
    throw error;
  }
}
var import_server10;
var init_update_monitor_server = __esm({
  "src/parallel/monitors/update-monitor.server.ts"() {
    "use strict";
    import_server10 = __toESM(require_server());
    init_logger();
  }
});

// src/parallel/monitors/get-monitor.server.ts
var get_monitor_server_exports = {};
__export(get_monitor_server_exports, {
  default: () => getMonitor
});
async function getMonitor(monitorId) {
  let workspaceConnection;
  try {
    workspaceConnection = (0, import_server11.getWorkspaceConnection)();
  } catch {
  }
  let userConnection;
  try {
    userConnection = (0, import_server11.getUserConnection)();
  } catch {
  }
  const apiKey = workspaceConnection?.value || userConnection?.value || "";
  if (!apiKey) {
    throw new Error("Parallel API key not configured");
  }
  const response = await fetch(`https://api.parallel.ai/v1alpha/monitors/${monitorId}`, {
    method: "GET",
    headers: {
      "x-api-key": apiKey,
      "Content-Type": "application/json"
    }
  });
  if (!response.ok) {
    const errorText = await response.text().catch(() => "Unknown error");
    throw new Error(`Failed to fetch monitor: ${response.status} ${errorText}`);
  }
  const data = await response.json();
  return monitorSchema.parse(data);
}
var import_server11, monitorSchema;
var init_get_monitor_server = __esm({
  "src/parallel/monitors/get-monitor.server.ts"() {
    "use strict";
    import_server11 = __toESM(require_server());
    init_esm();
    monitorSchema = external_exports.object({
      id: external_exports.string(),
      query: external_exports.string().optional(),
      cadence: external_exports.enum(["hourly", "daily", "weekly", "every_two_weeks"]).optional(),
      status: external_exports.string().optional(),
      webhook: external_exports.object({
        url: external_exports.string(),
        event_types: external_exports.array(external_exports.string())
      }).optional(),
      metadata: external_exports.record(external_exports.unknown()).optional()
    });
  }
});

// src/parallel/parallel-error.ts
var ParallelApiError;
var init_parallel_error = __esm({
  "src/parallel/parallel-error.ts"() {
    "use strict";
    ParallelApiError = class extends Error {
      constructor(status, message, body) {
        super(message);
        this.status = status;
        this.body = body;
        this.name = "ParallelApiError";
      }
    };
  }
});

// src/parallel/parallel-client.ts
async function parallelFetch(endpoint, options, apiKey) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: options.method,
    headers: {
      "x-api-key": apiKey,
      "Content-Type": "application/json",
      ...options.headers || {}
    },
    body: options.body ? JSON.stringify(options.body) : void 0
  });
  const text = await response.text();
  let json;
  try {
    json = text ? JSON.parse(text) : void 0;
  } catch {
    json = { message: text };
  }
  if (!response.ok) {
    let errorMessage = response.statusText;
    if (json && typeof json === "object" && "error" in json && typeof json.error === "object" && json.error && "message" in json.error && typeof json.error.message === "string") {
      errorMessage = json.error.message;
    }
    throw new ParallelApiError(response.status, errorMessage, json);
  }
  return json;
}
var BASE_URL;
var init_parallel_client = __esm({
  "src/parallel/parallel-client.ts"() {
    "use strict";
    init_parallel_error();
    BASE_URL = "https://api.parallel.ai";
  }
});

// src/parallel/monitors/schema.ts
var createMonitorRequestSchema, createMonitorResponseSchema, eventSchema, eventGroupResponseSchema;
var init_schema = __esm({
  "src/parallel/monitors/schema.ts"() {
    "use strict";
    init_esm();
    createMonitorRequestSchema = external_exports.object({
      query: external_exports.string().min(10).max(500),
      cadence: external_exports.enum(["hourly", "daily", "weekly", "every_two_weeks"]),
      webhook: external_exports.object({
        url: external_exports.string().url(),
        event_types: external_exports.array(
          external_exports.enum([
            "monitor.event.detected",
            "monitor.execution.completed",
            "monitor.execution.failed"
          ])
        )
      }),
      metadata: external_exports.object({
        company_record_id: external_exports.string(),
        company_name: external_exports.string(),
        created_by: external_exports.string()
      })
    });
    createMonitorResponseSchema = external_exports.object({
      monitor_id: external_exports.string(),
      status: external_exports.string(),
      created_at: external_exports.string()
    });
    eventSchema = external_exports.object({
      event_group_id: external_exports.string(),
      output: external_exports.string(),
      event_date: external_exports.string(),
      source_urls: external_exports.array(external_exports.string()).optional().default([])
    });
    eventGroupResponseSchema = external_exports.object({
      events: external_exports.array(eventSchema)
    });
  }
});

// src/parallel/monitors/get-event-group.server.ts
var get_event_group_server_exports = {};
__export(get_event_group_server_exports, {
  default: () => getEventGroup
});
async function getEventGroup(monitorId, eventGroupId, apiKey) {
  const maxRetries = 1;
  let lastError;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await parallelFetch(
        `/v1alpha/monitors/${monitorId}/event_groups/${eventGroupId}`,
        { method: "GET" },
        apiKey
      );
      return eventGroupResponseSchema.parse(response);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (error && typeof error === "object" && "status" in error && typeof error.status === "number" && error.status >= 500 && error.status < 600 && attempt < maxRetries) {
        const delay = 250 + Math.random() * 250;
        await new Promise((resolve) => setTimeout(resolve, delay));
        continue;
      }
      throw error;
    }
  }
  throw lastError || new Error("Failed to fetch event group");
}
var init_get_event_group_server = __esm({
  "src/parallel/monitors/get-event-group.server.ts"() {
    "use strict";
    init_parallel_client();
    init_schema();
  }
});

// src/parallel/monitors/delete-monitors.server.ts
var delete_monitors_server_exports = {};
__export(delete_monitors_server_exports, {
  default: () => deleteMonitors
});
async function deleteMonitors({
  companyRecordId,
  monitorIds
}) {
  try {
    let workspaceConnection;
    try {
      workspaceConnection = (0, import_server12.getWorkspaceConnection)();
    } catch {
    }
    let userConnection;
    try {
      userConnection = (0, import_server12.getUserConnection)();
    } catch {
    }
    const apiKey = workspaceConnection?.value || userConnection?.value || "";
    if (!apiKey) {
      return {
        success: false,
        deletedCount: 0,
        message: "Parallel API key not configured"
      };
    }
    let deletedCount = 0;
    const failedDeletes = [];
    for (const monitorId of monitorIds) {
      try {
        const response = await fetch(
          `https://api.parallel.ai/v1alpha/monitors/${monitorId}`,
          {
            method: "DELETE",
            headers: {
              "x-api-key": apiKey,
              "Content-Type": "application/json"
            }
          }
        );
        if (response.ok) {
          deletedCount++;
          logInfo("Monitor deleted", { monitor_id: monitorId });
        } else {
          failedDeletes.push(monitorId);
          logError("Failed to delete monitor", {
            monitor_id: monitorId,
            status: response.status
          });
        }
      } catch (error) {
        failedDeletes.push(monitorId);
        logError("Error deleting monitor", {
          monitor_id: monitorId,
          error_msg: error instanceof Error ? error.message : String(error)
        });
      }
    }
    const company = await getCompany(companyRecordId);
    const currentMonitorIdsValue = getTextValue(company.values.pws_monitor_id) || "";
    const currentMonitorIds = currentMonitorIdsValue.split(",").map((id) => id.trim()).filter(Boolean);
    const updatedMonitorIds = currentMonitorIds.filter((id) => !monitorIds.includes(id));
    await updateCompany({
      recordId: companyRecordId,
      monitorIds: updatedMonitorIds
    });
    logInfo("Company monitor IDs updated after deletion", {
      company_record_id: companyRecordId,
      deleted_count: deletedCount,
      remaining_monitors: updatedMonitorIds.length
    });
    if (failedDeletes.length > 0) {
      return {
        success: false,
        deletedCount,
        message: `Deleted ${deletedCount} monitors, but ${failedDeletes.length} failed.`
      };
    }
    return {
      success: true,
      deletedCount
    };
  } catch (error) {
    logError("Failed to delete monitors", {
      error_msg: error instanceof Error ? error.message : String(error)
    });
    return {
      success: false,
      deletedCount: 0,
      message: error instanceof Error ? error.message : "Unknown error"
    };
  }
}
var import_server12;
var init_delete_monitors_server = __esm({
  "src/parallel/monitors/delete-monitors.server.ts"() {
    "use strict";
    import_server12 = __toESM(require_server());
    init_get_company_server();
    init_schemas();
    init_update_company_server();
    init_logger();
  }
});

// src/parallel/monitors/create-monitor.server.ts
var create_monitor_server_exports = {};
__export(create_monitor_server_exports, {
  default: () => createMonitor
});
async function createMonitor(request, apiKey) {
  console.log("Calling Parallel API to create monitor:", {
    query: request.query,
    cadence: request.cadence,
    webhook_url: request.webhook.url,
    metadata: request.metadata
  });
  try {
    const response = await parallelFetch(
      "/v1alpha/monitors",
      {
        method: "POST",
        body: request
      },
      apiKey
    );
    console.log("Raw response from Parallel API:", response);
    const validated = createMonitorResponseSchema.parse(response);
    console.log("\u2713 Response validated successfully");
    return validated;
  } catch (error) {
    console.error("Failed to create monitor in Parallel:", {
      error: error instanceof Error ? error.message : String(error),
      request
    });
    throw error;
  }
}
var init_create_monitor_server = __esm({
  "src/parallel/monitors/create-monitor.server.ts"() {
    "use strict";
    init_parallel_client();
    init_schema();
  }
});

// src/parallel/monitors/create-monitor-and-update-company.server.ts
var create_monitor_and_update_company_server_exports = {};
__export(create_monitor_and_update_company_server_exports, {
  default: () => createMonitorAndUpdateCompany
});
async function createMonitorAndUpdateCompany(request, companyRecordId) {
  console.log("=== Starting Monitor Creation Flow ===", {
    companyRecordId,
    query: request.query,
    cadence: request.cadence
  });
  try {
    console.log("Step 1: Ensuring company attributes exist...");
    await ensureCompanyAttributes();
    console.log("\u2713 Company attributes ready");
    console.log("Step 2: Getting Parallel API key from connection...");
    const apiKey = await ensureParallelConnection();
    console.log("\u2713 API key retrieved");
    console.log("Step 3: Creating monitor in Parallel API...");
    const response = await createMonitor(request, apiKey);
    console.log("\u2713 Monitor created successfully:", {
      monitor_id: response.monitor_id,
      status: response.status
    });
    console.log("Step 4: Updating company record in Attio...");
    await updateCompany({
      recordId: companyRecordId,
      parallelMonitorId: response.monitor_id
    });
    console.log("\u2713 Company record updated with monitor info");
    console.log("=== Monitor Creation Flow Complete ===", {
      monitorId: response.monitor_id,
      status: response.status
    });
    return {
      monitorId: response.monitor_id,
      status: response.status
    };
  } catch (error) {
    console.error("\u274C Monitor creation flow failed:", {
      error: error instanceof Error ? error.message : String(error),
      companyRecordId
    });
    throw error;
  }
}
var init_create_monitor_and_update_company_server = __esm({
  "src/parallel/monitors/create-monitor-and-update-company.server.ts"() {
    "use strict";
    init_ensure_company_attributes_server();
    init_update_company_server();
    init_ensure_parallel_connection_server();
    init_create_monitor_server();
  }
});

// src/parallel/monitors/create-bulk-monitors.server.ts
var create_bulk_monitors_server_exports = {};
__export(create_bulk_monitors_server_exports, {
  default: () => createBulkMonitors
});
function buildCompanyContext(companyName, domain) {
  if (domain) {
    return `Company: ${companyName} (${domain})

`;
  }
  return `Company: ${companyName}

`;
}
async function createBulkMonitors(params) {
  const { companyRecordIds, selectedTemplates, customQuery, cadence, webhookUrl, createdBy } = params;
  let workspaceConnection;
  try {
    workspaceConnection = (0, import_server13.getWorkspaceConnection)();
  } catch {
  }
  let userConnection;
  try {
    userConnection = (0, import_server13.getUserConnection)();
  } catch {
  }
  const apiKey = workspaceConnection?.value || userConnection?.value;
  if (!apiKey) {
    throw new Error("Parallel API key not configured");
  }
  const results = [];
  let totalCreated = 0;
  for (const companyRecordId of companyRecordIds) {
    const companyResult = {
      companyRecordId,
      companyName: "",
      monitorIds: [],
      errors: []
    };
    try {
      const company = await getCompany(companyRecordId);
      const companyName = getTextValue(company.values.name) || "Unknown Company";
      companyResult.companyName = companyName;
      const domains = company.values.domains?.filter((d) => d.active_until === null).map((d) => d.domain).filter(Boolean) || [];
      const primaryDomain = domains[0] || "";
      const companyContext = buildCompanyContext(companyName, primaryDomain);
      logInfo("Creating monitors for company", {
        companyRecordId,
        companyName,
        domain: primaryDomain,
        templateCount: selectedTemplates.length,
        hasCustomQuery: !!customQuery
      });
      for (const templateKey of selectedTemplates) {
        const templateFunc = MONITOR_TEMPLATES[templateKey];
        if (!templateFunc) {
          companyResult.errors.push(`Unknown template: ${templateKey}`);
          continue;
        }
        try {
          const templateQuery = templateFunc(companyName);
          const query = companyContext + templateQuery;
          const response = await createMonitor(
            {
              query,
              cadence,
              webhook: {
                url: webhookUrl,
                event_types: [
                  "monitor.event.detected",
                  "monitor.execution.completed",
                  "monitor.execution.failed"
                ]
              },
              metadata: {
                company_record_id: companyRecordId,
                company_name: companyName,
                created_by: createdBy
              }
            },
            apiKey
          );
          companyResult.monitorIds.push(response.monitor_id);
          totalCreated++;
          logInfo("Monitor created from template", {
            companyRecordId,
            templateKey,
            monitorId: response.monitor_id
          });
        } catch (error) {
          const errorMsg = `Failed to create ${templateKey} monitor: ${error instanceof Error ? error.message : String(error)}`;
          companyResult.errors.push(errorMsg);
          logError("Failed to create monitor from template", {
            companyRecordId,
            templateKey,
            error_msg: error instanceof Error ? error.message : String(error)
          });
        }
      }
      if (customQuery && customQuery.trim().length > 0) {
        try {
          const query = companyContext + customQuery;
          const response = await createMonitor(
            {
              query,
              cadence,
              webhook: {
                url: webhookUrl,
                event_types: [
                  "monitor.event.detected",
                  "monitor.execution.completed",
                  "monitor.execution.failed"
                ]
              },
              metadata: {
                company_record_id: companyRecordId,
                company_name: companyName,
                created_by: createdBy
              }
            },
            apiKey
          );
          companyResult.monitorIds.push(response.monitor_id);
          totalCreated++;
          logInfo("Monitor created from custom query", {
            companyRecordId,
            monitorId: response.monitor_id
          });
        } catch (error) {
          const errorMsg = `Failed to create custom monitor: ${error instanceof Error ? error.message : String(error)}`;
          companyResult.errors.push(errorMsg);
          logError("Failed to create monitor from custom query", {
            companyRecordId,
            error_msg: error instanceof Error ? error.message : String(error)
          });
        }
      }
      if (companyResult.monitorIds.length > 0) {
        try {
          await appendMonitorIds({
            recordId: companyRecordId,
            monitorIds: companyResult.monitorIds
          });
          logInfo("Updated company with monitor IDs", {
            companyRecordId,
            monitorCount: companyResult.monitorIds.length
          });
        } catch (error) {
          const errorMsg = `Failed to update company with monitor IDs: ${error instanceof Error ? error.message : String(error)}`;
          companyResult.errors.push(errorMsg);
          logError("Failed to update company with monitor IDs", {
            companyRecordId,
            error_msg: error instanceof Error ? error.message : String(error)
          });
        }
      }
    } catch (error) {
      const errorMsg = `Failed to process company: ${error instanceof Error ? error.message : String(error)}`;
      companyResult.errors.push(errorMsg);
      logError("Failed to process company", {
        companyRecordId,
        error_msg: error instanceof Error ? error.message : String(error)
      });
    }
    results.push(companyResult);
  }
  logInfo("Bulk monitor creation completed", {
    totalCompanies: companyRecordIds.length,
    totalCreated,
    totalErrors: results.reduce((sum, r) => sum + (r.errors?.length || 0), 0)
  });
  return {
    totalCreated,
    results
  };
}
var import_server13, MONITOR_TEMPLATES;
var init_create_bulk_monitors_server = __esm({
  "src/parallel/monitors/create-bulk-monitors.server.ts"() {
    "use strict";
    import_server13 = __toESM(require_server());
    init_update_company_server();
    init_get_company_server();
    init_schemas();
    init_logger();
    init_create_monitor_server();
    MONITOR_TEMPLATES = {
      executive_leadership: (companyName) => `Monitor for executive leadership changes at ${companyName}. Track appointments, departures, and role changes of C-suite executives and board members.`,
      product_announcements: (companyName) => `Monitor for new product announcements and launches by ${companyName}. Track product releases, feature updates, and service launches.`,
      positive_mentions: (companyName) => `Monitor for positive mentions of ${companyName} in media and social platforms. Track awards, recognition, positive reviews, and favorable coverage.`,
      negative_mentions: (companyName) => `Monitor for negative mentions of ${companyName} in media and social platforms. Track controversies, complaints, negative reviews, and critical coverage.`,
      conferences_events: (companyName) => `Monitor for conferences, events, and speaking engagements by ${companyName}. Track event participation, sponsorships, and presentations.`,
      office_openings: (companyName) => `Monitor for new office openings and expansions by ${companyName}. Track new locations, facility announcements, and geographic expansion.`
    };
  }
});

// src/parallel/monitors/cancel-all-monitors.server.ts
var cancel_all_monitors_server_exports = {};
__export(cancel_all_monitors_server_exports, {
  default: () => cancelAllMonitors
});
async function cancelAllMonitors() {
  logInfo("Starting bulk monitor cancellation");
  let apiKey;
  try {
    const workspaceConn = (0, import_server14.getWorkspaceConnection)();
    apiKey = workspaceConn?.value;
  } catch {
  }
  if (!apiKey) {
    try {
      const userConn = (0, import_server14.getUserConnection)();
      apiKey = userConn?.value;
    } catch {
    }
  }
  if (!apiKey) {
    throw new Error("Parallel API key not configured");
  }
  const companiesResponse = await fetch(
    "https://api.attio.com/v2/objects/companies/records/query",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${import_server14.ATTIO_API_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        limit: 500
        // Get up to 500 companies
      })
    }
  );
  if (!companiesResponse.ok) {
    throw new Error(`Failed to fetch companies: ${companiesResponse.statusText}`);
  }
  const companiesData = await companiesResponse.json();
  const companies = companiesData.data || [];
  logInfo(`Found ${companies.length} total companies`);
  const results = [];
  let companiesWithMonitors = 0;
  for (const companyData of companies) {
    try {
      const company = attioCompanySchema.parse(companyData);
      const companyName = getTextValue(company.values.name) || "Unknown";
      const monitorIdsValue = getTextValue(company.values.pws_monitor_id) || "";
      if (!monitorIdsValue) {
        continue;
      }
      companiesWithMonitors++;
      const monitorIds = monitorIdsValue.split(",").map((id) => id.trim()).filter(Boolean);
      logInfo(`Processing ${monitorIds.length} monitors for company: ${companyName}`);
      for (const monitorId of monitorIds) {
        const cancelResult = await cancelMonitor(monitorId, apiKey);
        results.push({
          monitorId,
          companyName,
          companyRecordId: company.id.record_id,
          status: cancelResult.status,
          error: cancelResult.error
        });
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      try {
        await updateCompany({
          recordId: company.id.record_id,
          parallelMonitorId: "",
          // Clear the field
          monitorStatus: "none"
        });
        logInfo(`Cleared monitor IDs from company: ${companyName}`);
      } catch (error) {
        logError("Failed to clear monitor IDs from company", {
          companyName,
          companyRecordId: company.id.record_id,
          error_msg: error instanceof Error ? error.message : String(error)
        });
      }
    } catch (error) {
      logError("Failed to process company", {
        error_msg: error instanceof Error ? error.message : String(error)
      });
    }
  }
  const totalCancelled = results.filter((r) => r.status === "cancelled").length;
  const totalFailed = results.filter((r) => r.status === "failed").length;
  const totalNotFound = results.filter((r) => r.status === "not_found").length;
  logInfo("Bulk monitor cancellation completed", {
    companiesWithMonitors,
    totalCancelled,
    totalFailed,
    totalNotFound
  });
  return {
    results,
    totalCancelled,
    totalFailed,
    totalNotFound
  };
}
async function cancelMonitor(monitorId, apiKey) {
  try {
    const response = await fetch(`https://api.parallel.ai/v1alpha/monitors/${monitorId}`, {
      method: "DELETE",
      headers: {
        "x-api-key": apiKey,
        "Content-Type": "application/json"
      }
    });
    if (response.status === 404) {
      logWarn("Monitor not found (may already be deleted)", { monitorId });
      return { status: "not_found" };
    }
    if (!response.ok) {
      const errorBody = await response.text().catch(() => "Unknown error");
      logError("Failed to cancel monitor", {
        monitorId,
        status: response.status,
        error: errorBody
      });
      return {
        status: "failed",
        error: `HTTP ${response.status}: ${errorBody}`
      };
    }
    logInfo("Monitor cancelled successfully", { monitorId });
    return { status: "cancelled" };
  } catch (error) {
    logError("Error cancelling monitor", {
      monitorId,
      error_msg: error instanceof Error ? error.message : String(error)
    });
    return {
      status: "failed",
      error: error instanceof Error ? error.message : String(error)
    };
  }
}
var import_server14;
var init_cancel_all_monitors_server = __esm({
  "src/parallel/monitors/cancel-all-monitors.server.ts"() {
    "use strict";
    import_server14 = __toESM(require_server());
    init_schemas();
    init_update_company_server();
    init_logger();
  }
});

// src/utils/format-monitor-event.ts
function formatMonitorEvent(event, detectionTimeISO) {
  const sources = event.source_urls && event.source_urls.length > 0 ? event.source_urls.map((u) => `- ${u}`).join("\n") : "- none provided";
  return [
    `### Event Date: ${event.event_date}`,
    `Detected: ${detectionTimeISO}`,
    `EventGroupID: ${event.event_group_id}`,
    "",
    event.output.trim(),
    "",
    "Sources:",
    sources,
    "",
    "---",
    ""
  ].join("\n");
}
function dedupeExists(current, eventGroupId) {
  if (!current) return false;
  return current.includes(`EventGroupID: ${eventGroupId}`);
}
function prependEventBlock(existingNews, newBlock) {
  const MAX_SIZE = 200 * 1024;
  const combined = newBlock + (existingNews || "");
  if (combined.length <= MAX_SIZE) {
    return combined;
  }
  const truncated = combined.substring(0, MAX_SIZE);
  return `${truncated}

[... truncated; oldest entries archived elsewhere ]
`;
}
var init_format_monitor_event = __esm({
  "src/utils/format-monitor-event.ts"() {
    "use strict";
  }
});

// src/webhooks/parallel-monitor-events.webhook.ts
var parallel_monitor_events_webhook_exports = {};
__export(parallel_monitor_events_webhook_exports, {
  default: () => parallel_monitor_events_webhook_default
});
async function parallel_monitor_events_webhook_default(request) {
  const receivedAt = (/* @__PURE__ */ new Date()).toISOString();
  try {
    const rawBody = await request.text();
    let payload;
    try {
      payload = webhookPayloadSchema.parse(JSON.parse(rawBody));
    } catch (error) {
      logError("Invalid webhook payload", {
        error_msg: error instanceof Error ? error.message : String(error)
      });
      return new Response(
        JSON.stringify({
          message: "Invalid payload",
          received_at: receivedAt
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" }
        }
      );
    }
    logInfo("Webhook received", {
      event_type: payload.type,
      monitor_id: payload.data.monitor_id,
      company_record_id: payload.data.metadata.company_record_id
    });
    switch (payload.type) {
      case "monitor.event.detected":
        await handleEventDetected(payload);
        break;
      case "monitor.execution.failed":
        await handleExecutionFailed(payload);
        break;
      case "monitor.execution.completed":
        logInfo("Monitor execution completed", {
          monitor_id: payload.data.monitor_id
        });
        break;
      default:
        logInfo("Unknown webhook type", {
          event_type: payload.type
        });
    }
    return new Response(
      JSON.stringify({
        message: "Webhook processed",
        received_at: receivedAt
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" }
      }
    );
  } catch (error) {
    logError("Webhook processing error", {
      error_msg: error instanceof Error ? error.message : String(error)
    });
    return new Response(
      JSON.stringify({
        message: "Internal error",
        received_at: receivedAt
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
}
async function handleEventDetected(payload) {
  if (!payload.data.event) {
    logWarn("No event data in monitor.event.detected webhook");
    return;
  }
  if (!payload.data.event.event_group_id) {
    logWarn("No event_group_id in monitor.event.detected webhook", {
      monitor_id: payload.data.monitor_id
    });
    return;
  }
  const { monitor_id } = payload.data;
  const { event_group_id } = payload.data.event;
  const { company_record_id } = payload.data.metadata;
  try {
    let workspaceConnection;
    try {
      workspaceConnection = (0, import_server15.getWorkspaceConnection)();
    } catch {
    }
    let userConnection;
    try {
      userConnection = (0, import_server15.getUserConnection)();
    } catch {
    }
    const apiKey = workspaceConnection?.value || userConnection?.value || "";
    if (!apiKey) {
      logError("Parallel API key not configured");
      return;
    }
    let eventGroup;
    try {
      eventGroup = await getEventGroup(monitor_id, event_group_id, apiKey);
    } catch (error) {
      if (error && typeof error === "object" && "status" in error && error.status === 404) {
        logWarn("Event group not found", {
          monitor_id,
          event_group_id
        });
        return;
      }
      throw error;
    }
    if (!eventGroup.events || eventGroup.events.length === 0) {
      logWarn("No events in event group", {
        monitor_id,
        event_group_id
      });
      return;
    }
    let company;
    try {
      company = await getCompany(company_record_id);
    } catch (error) {
      logError("Failed to fetch company", {
        company_record_id,
        monitor_id,
        error_msg: error instanceof Error ? error.message : String(error)
      });
      return;
    }
    const currentNews = getTextValue(company.values.pws_news_updates);
    for (const event of eventGroup.events) {
      if (dedupeExists(currentNews, event.event_group_id)) {
        logInfo("Event already processed (dedupe)", {
          event_group_id: event.event_group_id
        });
        continue;
      }
      const eventBlock = formatMonitorEvent(event, payload.timestamp);
      const updatedNews = prependEventBlock(currentNews, eventBlock);
      await updateCompany({
        recordId: company.id.record_id,
        newsUpdates: updatedNews,
        lastNewsCheck: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
        // YYYY-MM-DD
      });
      try {
        await createNote({
          recordId: company.id.record_id,
          title: `[Monitor Event] ${event.event_group_id}`,
          content: formatNoteContent(event, payload.timestamp)
        });
        logInfo("Note created for event", {
          event_group_id: event.event_group_id,
          company_record_id: company.id.record_id
        });
      } catch (error) {
        logError("Failed to create note for event", {
          event_group_id: event.event_group_id,
          company_record_id: company.id.record_id,
          error_msg: error instanceof Error ? error.message : String(error)
        });
      }
      logInfo("Event processed and added to company", {
        event_group_id: event.event_group_id,
        company_record_id: company.id.record_id
      });
    }
  } catch (error) {
    logError("Failed to process event.detected webhook", {
      monitor_id,
      event_group_id,
      company_record_id,
      error_msg: error instanceof Error ? error.message : String(error)
    });
  }
}
function formatNoteContent(event, timestamp) {
  const date = event.event_date || "Date not available";
  const description = event.output || "No description available";
  const sources = event.source_urls && event.source_urls.length > 0 ? event.source_urls.map((s) => `- ${s}`).join("\n") : "- No sources available";
  return `${date}

${description}

Sources:
${sources}

Detected: ${timestamp}
Event Group ID: ${event.event_group_id}`;
}
async function handleExecutionFailed(payload) {
  const { monitor_id } = payload.data;
  const { company_record_id } = payload.data.metadata;
  const errorMessage = payload.data.error?.message || "Unknown error";
  try {
    logInfo("Monitor execution failed", {
      monitor_id,
      company_record_id,
      error_msg: errorMessage
    });
  } catch (error) {
    logError("Failed to process execution.failed webhook", {
      monitor_id,
      company_record_id,
      error_msg: error instanceof Error ? error.message : String(error)
    });
  }
}
var import_server15, webhookEventSchema, webhookMetadataSchema, webhookErrorSchema, webhookDataSchema, webhookPayloadSchema;
var init_parallel_monitor_events_webhook = __esm({
  "src/webhooks/parallel-monitor-events.webhook.ts"() {
    "use strict";
    import_server15 = __toESM(require_server());
    init_esm();
    init_create_note_server();
    init_get_company_server();
    init_schemas();
    init_update_company_server();
    init_get_event_group_server();
    init_format_monitor_event();
    init_logger();
    webhookEventSchema = external_exports.object({
      event_group_id: external_exports.string().optional()
    });
    webhookMetadataSchema = external_exports.object({
      company_record_id: external_exports.string(),
      company_name: external_exports.string(),
      created_by: external_exports.string()
    });
    webhookErrorSchema = external_exports.object({
      message: external_exports.string(),
      code: external_exports.string().optional()
    });
    webhookDataSchema = external_exports.object({
      monitor_id: external_exports.string(),
      event: webhookEventSchema.optional().nullable(),
      error: webhookErrorSchema.optional().nullable(),
      metadata: webhookMetadataSchema
    });
    webhookPayloadSchema = external_exports.object({
      type: external_exports.enum([
        "monitor.event.detected",
        "monitor.execution.completed",
        "monitor.execution.failed"
      ]),
      timestamp: external_exports.string(),
      data: webhookDataSchema
    });
  }
});

// src/events/connection-removed.event.ts
var connection_removed_event_exports = {};
__export(connection_removed_event_exports, {
  default: () => connectionRemoved
});
async function connectionRemoved({
  connection: _connection
}) {
  try {
    logInfo("Connection removed event triggered", {
      action: "cleanup_webhook"
    });
    const webhookId = await getWebhookHandlerId();
    if (webhookId) {
      try {
        await (0, import_server16.deleteWebhookHandler)(webhookId);
        logInfo("Webhook handler deleted successfully", {
          webhook_id: webhookId,
          action: "webhook_deleted"
        });
        console.log(`\u2713 Webhook handler deleted: ${webhookId}`);
      } catch (error) {
        logWarn("Failed to delete webhook handler (may already be deleted)", {
          webhook_id: webhookId,
          error_msg: error instanceof Error ? error.message : String(error),
          action: "webhook_deletion_failed"
        });
        console.warn(`\u26A0\uFE0F  Could not delete webhook handler ${webhookId}:`, error);
      }
    } else {
      logInfo("No webhook handler ID found in settings", {
        action: "cleanup_skipped"
      });
    }
    await clearWebhookHandlerId();
    await clearWebhookUrl();
    logInfo("Workspace settings cleared", {
      action: "settings_cleared"
    });
    console.log("\u2713 Parallel webhook configuration cleared");
  } catch (error) {
    logError("Error during connection removal cleanup", {
      error_msg: error instanceof Error ? error.message : String(error),
      action: "cleanup_error"
    });
    console.error("\u274C Cleanup error (non-fatal):", error);
  }
}
var import_server16;
var init_connection_removed_event = __esm({
  "src/events/connection-removed.event.ts"() {
    "use strict";
    import_server16 = __toESM(require_server());
    init_logger();
    init_settings_helpers();
  }
});

// src/events/connection-added.event.ts
var connection_added_event_exports = {};
__export(connection_added_event_exports, {
  default: () => connectionAdded
});
async function connectionAdded({
  connection: _connection
}) {
  try {
    logInfo("Connection added event triggered", {
      action: "register_webhook"
    });
    await ensureCompanyAttributes();
    const webhook = await (0, import_server17.createWebhookHandler)({
      fileName: "parallel-monitor-events"
      // WITHOUT .webhook.ts suffix
    });
    logInfo("Webhook handler created successfully", {
      webhook_id: webhook.id,
      webhook_url: webhook.url,
      action: "webhook_created"
    });
    await setWebhookHandlerId(webhook.id);
    await setWebhookUrl(webhook.url);
    logInfo("Webhook configuration stored in workspace settings", {
      webhook_id: webhook.id,
      action: "settings_updated"
    });
    console.log(`\u2713 Parallel webhook registered successfully: ${webhook.url}`);
  } catch (error) {
    logError("Failed to register webhook handler during connection setup", {
      error_msg: error instanceof Error ? error.message : String(error),
      action: "webhook_registration_failed"
    });
    console.error("\u274C Webhook registration failed:", error);
    throw new Error("Failed to register webhook handler. Please contact support or try again.");
  }
}
var import_server17;
var init_connection_added_event = __esm({
  "src/events/connection-added.event.ts"() {
    "use strict";
    import_server17 = __toESM(require_server());
    init_ensure_company_attributes_server();
    init_logger();
    init_settings_helpers();
  }
});

// src/app.settings.ts
var import_attio = __toESM(require_attio());
var settingsSchema = {
  workspace: {
    /**
     * The ID of the registered webhook handler
     * Set during connection.added event, used during connection.removed
     */
    parallel_webhook_handler_id: import_attio.Settings.string(),
    /**
     * The webhook URL returned by createWebhookHandler()
     * This URL is sent to Parallel API when creating monitors
     */
    parallel_webhook_url: import_attio.Settings.string()
  }
};
var app_settings_default = settingsSchema;

// ../../../../private/var/folders/_r/sbwsglk12rb7g7gxhv60fmx80000gp/T/tmp-62755-CYWB3D5JwOLA-.js
registerSettingsSchema(app_settings_default);
var modules = /* @__PURE__ */ new Map();
var webhookModules = /* @__PURE__ */ new Map();
var eventModules = /* @__PURE__ */ new Map();
var workflowModules = /* @__PURE__ */ new Map();
modules.set("utils/get-webhook-url.server", () => Promise.resolve().then(() => (init_get_webhook_url_server(), get_webhook_url_server_exports)));
modules.set("utils/ensure-parallel-connection.server", () => Promise.resolve().then(() => (init_ensure_parallel_connection_server(), ensure_parallel_connection_server_exports)));
modules.set("parallel/test-connection.server", () => Promise.resolve().then(() => (init_test_connection_server(), test_connection_server_exports)));
modules.set("parallel/get-connection-info.server", () => Promise.resolve().then(() => (init_get_connection_info_server(), get_connection_info_server_exports)));
modules.set("attio/update-company.server", () => Promise.resolve().then(() => (init_update_company_server(), update_company_server_exports)));
modules.set("attio/get-company.server", () => Promise.resolve().then(() => (init_get_company_server(), get_company_server_exports)));
modules.set("attio/find-company-by-monitor.server", () => Promise.resolve().then(() => (init_find_company_by_monitor_server(), find_company_by_monitor_server_exports)));
modules.set("attio/ensure-company-attributes.server", () => Promise.resolve().then(() => (init_ensure_company_attributes_server(), ensure_company_attributes_server_exports)));
modules.set("attio/create-note.server", () => Promise.resolve().then(() => (init_create_note_server(), create_note_server_exports)));
modules.set("parallel/monitors/update-monitor.server", () => Promise.resolve().then(() => (init_update_monitor_server(), update_monitor_server_exports)));
modules.set("parallel/monitors/get-monitor.server", () => Promise.resolve().then(() => (init_get_monitor_server(), get_monitor_server_exports)));
modules.set("parallel/monitors/get-event-group.server", () => Promise.resolve().then(() => (init_get_event_group_server(), get_event_group_server_exports)));
modules.set("parallel/monitors/delete-monitors.server", () => Promise.resolve().then(() => (init_delete_monitors_server(), delete_monitors_server_exports)));
modules.set("parallel/monitors/create-monitor.server", () => Promise.resolve().then(() => (init_create_monitor_server(), create_monitor_server_exports)));
modules.set("parallel/monitors/create-monitor-and-update-company.server", () => Promise.resolve().then(() => (init_create_monitor_and_update_company_server(), create_monitor_and_update_company_server_exports)));
modules.set("parallel/monitors/create-bulk-monitors.server", () => Promise.resolve().then(() => (init_create_bulk_monitors_server(), create_bulk_monitors_server_exports)));
modules.set("parallel/monitors/cancel-all-monitors.server", () => Promise.resolve().then(() => (init_cancel_all_monitors_server(), cancel_all_monitors_server_exports)));
webhookModules.set("parallel-monitor-events", () => Promise.resolve().then(() => (init_parallel_monitor_events_webhook(), parallel_monitor_events_webhook_exports)));
eventModules.set("connection-removed", () => Promise.resolve().then(() => (init_connection_removed_event(), connection_removed_event_exports)));
eventModules.set("connection-added", () => Promise.resolve().then(() => (init_connection_added_event(), connection_added_event_exports)));
var stdin_default;
var stdin_webhooks_default;
var stdin_events_default;
var stdin_workflow_block_handlers_default;
function main() {
  stdin_default = async function(moduleHash, args) {
    const module = modules.get(moduleHash);
    if (!module) {
      throw new Error(`Module ${moduleHash} not found`);
    }
    const func = (await module()).default;
    if (!func) {
      throw new Error(`Default export not found in module ${moduleHash}`);
    }
    if (typeof func !== "function") {
      throw new Error(`${moduleHash} does not export a function`);
    }
    return func(...args);
  };
  stdin_webhooks_default = async function(webhookModuleId, args) {
    const module = webhookModules.get(webhookModuleId);
    if (!module) {
      throw new Error(`Webhook handler not found: ${webhookModuleId}`);
    }
    const func = (await module()).default;
    if (!func) {
      throw new Error(`Default export not found in module ${webhookModuleId}`);
    }
    if (typeof func !== "function") {
      throw new Error(`${webhookModuleId} does not export a function`);
    }
    return func(...args);
  };
  stdin_events_default = async function(eventModuleId, args) {
    const module = eventModules.get(eventModuleId);
    if (!module) {
      throw new Error("Event handler not found");
    }
    const func = (await module()).default;
    if (!func) {
      throw new Error(`Default export not found in module ${eventModuleId}`);
    }
    if (typeof func !== "function") {
      throw new Error(`${eventModuleId} does not export a function`);
    }
    return func(...args);
  };
  stdin_workflow_block_handlers_default = async function(blockId, handler, args) {
    const modules2 = workflowModules.get(blockId);
    if (!modules2) {
      throw new Error("Workflow block modules not found");
    }
    const handlerData = modules2[handler];
    if (!handlerData) {
      throw new Error(`Workflow block module ${JSON.stringify(handler)} not found`);
    }
    if (handler === "schema") {
      const schema = (await handlerData.module())[handlerData.export];
      if (!schema) {
        throw new Error(`"${handler}" export not found in module ${JSON.stringify(blockId)}`);
      }
      return schema;
    }
    const func = (await handlerData.module())[handlerData.export];
    if (!func) {
      throw new Error(`"${handler}" export not found in module ${JSON.stringify(blockId)}`);
    }
    if (typeof func !== "function") {
      throw new Error(`"${handler}" export in module ${JSON.stringify(blockId)} is not a function`);
    }
    return args ? func(...args) : func();
  };
}
main();
