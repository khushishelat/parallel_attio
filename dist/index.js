(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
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

  // global-externals:attio/client
  var require_client = __commonJS({
    "global-externals:attio/client"(exports, module) {
      module.exports = ATTIO_CLIENT_EXTENSION_SDK;
    }
  });

  // global-externals:react
  var require_react = __commonJS({
    "global-externals:react"(exports, module) {
      module.exports = React;
    }
  });

  // node_modules/react/cjs/react-jsx-runtime.development.js
  var require_react_jsx_runtime_development = __commonJS({
    "node_modules/react/cjs/react-jsx-runtime.development.js"(exports) {
      "use strict";
      (function() {
        function getComponentNameFromType(type) {
          if (null == type) return null;
          if ("function" === typeof type)
            return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
          if ("string" === typeof type) return type;
          switch (type) {
            case REACT_FRAGMENT_TYPE:
              return "Fragment";
            case REACT_PROFILER_TYPE:
              return "Profiler";
            case REACT_STRICT_MODE_TYPE:
              return "StrictMode";
            case REACT_SUSPENSE_TYPE:
              return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
              return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
              return "Activity";
          }
          if ("object" === typeof type)
            switch ("number" === typeof type.tag && console.error(
              "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
            ), type.$$typeof) {
              case REACT_PORTAL_TYPE:
                return "Portal";
              case REACT_CONTEXT_TYPE:
                return (type.displayName || "Context") + ".Provider";
              case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
              case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
              case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
              case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                  return getComponentNameFromType(type(innerType));
                } catch (x) {
                }
            }
          return null;
        }
        function testStringCoercion(value) {
          return "" + value;
        }
        function checkKeyStringCoercion(value) {
          try {
            testStringCoercion(value);
            var JSCompiler_inline_result = false;
          } catch (e) {
            JSCompiler_inline_result = true;
          }
          if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(
              JSCompiler_inline_result,
              "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
              JSCompiler_inline_result$jscomp$0
            );
            return testStringCoercion(value);
          }
        }
        function getTaskName(type) {
          if (type === REACT_FRAGMENT_TYPE) return "<>";
          if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE)
            return "<...>";
          try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
          } catch (x) {
            return "<...>";
          }
        }
        function getOwner() {
          var dispatcher = ReactSharedInternals.A;
          return null === dispatcher ? null : dispatcher.getOwner();
        }
        function UnknownOwner() {
          return Error("react-stack-top-frame");
        }
        function hasValidKey(config) {
          if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return false;
          }
          return void 0 !== config.key;
        }
        function defineKeyPropWarningGetter(props, displayName) {
          function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = true, console.error(
              "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
              displayName
            ));
          }
          warnAboutAccessingKey.isReactWarning = true;
          Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: true
          });
        }
        function elementRefGetterWithDeprecationWarning() {
          var componentName = getComponentNameFromType(this.type);
          didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = true, console.error(
            "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
          ));
          componentName = this.props.ref;
          return void 0 !== componentName ? componentName : null;
        }
        function ReactElement(type, key, self, source, owner, props, debugStack, debugTask) {
          self = props.ref;
          type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type,
            key,
            props,
            _owner: owner
          };
          null !== (void 0 !== self ? self : null) ? Object.defineProperty(type, "ref", {
            enumerable: false,
            get: elementRefGetterWithDeprecationWarning
          }) : Object.defineProperty(type, "ref", { enumerable: false, value: null });
          type._store = {};
          Object.defineProperty(type._store, "validated", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: 0
          });
          Object.defineProperty(type, "_debugInfo", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: null
          });
          Object.defineProperty(type, "_debugStack", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: debugStack
          });
          Object.defineProperty(type, "_debugTask", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: debugTask
          });
          Object.freeze && (Object.freeze(type.props), Object.freeze(type));
          return type;
        }
        function jsxDEVImpl(type, config, maybeKey, isStaticChildren, source, self, debugStack, debugTask) {
          var children = config.children;
          if (void 0 !== children)
            if (isStaticChildren)
              if (isArrayImpl(children)) {
                for (isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)
                  validateChildKeys(children[isStaticChildren]);
                Object.freeze && Object.freeze(children);
              } else
                console.error(
                  "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
                );
            else validateChildKeys(children);
          if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
              return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error(
              'A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />',
              isStaticChildren,
              children,
              keys,
              children
            ), didWarnAboutKeySpread[children + isStaticChildren] = true);
          }
          children = null;
          void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
          hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
          if ("key" in config) {
            maybeKey = {};
            for (var propName in config)
              "key" !== propName && (maybeKey[propName] = config[propName]);
          } else maybeKey = config;
          children && defineKeyPropWarningGetter(
            maybeKey,
            "function" === typeof type ? type.displayName || type.name || "Unknown" : type
          );
          return ReactElement(
            type,
            children,
            self,
            source,
            getOwner(),
            maybeKey,
            debugStack,
            debugTask
          );
        }
        function validateChildKeys(node) {
          "object" === typeof node && null !== node && node.$$typeof === REACT_ELEMENT_TYPE && node._store && (node._store.validated = 1);
        }
        var React2 = require_react(), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler");
        Symbol.for("react.provider");
        var REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
          return null;
        };
        React2 = {
          "react-stack-bottom-frame": function(callStackForError) {
            return callStackForError();
          }
        };
        var specialPropKeyWarningShown;
        var didWarnAboutElementRef = {};
        var unknownOwnerDebugStack = React2["react-stack-bottom-frame"].bind(
          React2,
          UnknownOwner
        )();
        var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
        var didWarnAboutKeySpread = {};
        exports.Fragment = REACT_FRAGMENT_TYPE;
        exports.jsx = function(type, config, maybeKey, source, self) {
          var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
          return jsxDEVImpl(
            type,
            config,
            maybeKey,
            false,
            source,
            self,
            trackActualOwner ? Error("react-stack-top-frame") : unknownOwnerDebugStack,
            trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
          );
        };
        exports.jsxs = function(type, config, maybeKey, source, self) {
          var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
          return jsxDEVImpl(
            type,
            config,
            maybeKey,
            true,
            source,
            self,
            trackActualOwner ? Error("react-stack-top-frame") : unknownOwnerDebugStack,
            trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
          );
        };
      })();
    }
  });

  // node_modules/react/jsx-runtime.js
  var require_jsx_runtime = __commonJS({
    "node_modules/react/jsx-runtime.js"(exports, module) {
      "use strict";
      if (false) {
        module.exports = null;
      } else {
        module.exports = require_react_jsx_runtime_development();
      }
    }
  });

  // global-externals:attio
  var require_attio = __commonJS({
    "global-externals:attio"(exports, module) {
      module.exports = ATTIO_ROOT_SDK;
    }
  });

  // src/record/actions/company-create-monitor-action.tsx
  var import_client2 = __toESM(require_client());

  // proxy-server-modules-plugin:../../attio/get-company.server
  async function get_company_default(...args) {
    return runServerFunction("attio/get-company.server", args);
  }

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

  // node_modules/zod/dist/esm/v3/helpers/util.js
  var util;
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
  var objectUtil;
  (function(objectUtil2) {
    objectUtil2.mergeShapes = (first, second) => {
      return {
        ...first,
        ...second
        // second overwrites first
      };
    };
  })(objectUtil || (objectUtil = {}));
  var ZodParsedType = util.arrayToEnum([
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
  var getParsedType = (data) => {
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

  // node_modules/zod/dist/esm/v3/ZodError.js
  var ZodIssueCode = util.arrayToEnum([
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
  var quotelessJson = (obj) => {
    const json = JSON.stringify(obj, null, 2);
    return json.replace(/"([^"]+)":/g, "$1:");
  };
  var ZodError = class _ZodError extends Error {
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

  // node_modules/zod/dist/esm/v3/locales/en.js
  var errorMap = (issue, _ctx) => {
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
  var en_default = errorMap;

  // node_modules/zod/dist/esm/v3/errors.js
  var overrideErrorMap = en_default;
  function setErrorMap(map) {
    overrideErrorMap = map;
  }
  function getErrorMap() {
    return overrideErrorMap;
  }

  // node_modules/zod/dist/esm/v3/helpers/parseUtil.js
  var makeIssue = (params) => {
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
  var EMPTY_PATH = [];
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
  var ParseStatus = class _ParseStatus {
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
  var INVALID = Object.freeze({
    status: "aborted"
  });
  var DIRTY = (value) => ({ status: "dirty", value });
  var OK = (value) => ({ status: "valid", value });
  var isAborted = (x) => x.status === "aborted";
  var isDirty = (x) => x.status === "dirty";
  var isValid = (x) => x.status === "valid";
  var isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;

  // node_modules/zod/dist/esm/v3/helpers/errorUtil.js
  var errorUtil;
  (function(errorUtil2) {
    errorUtil2.errToObj = (message) => typeof message === "string" ? { message } : message || {};
    errorUtil2.toString = (message) => typeof message === "string" ? message : message?.message;
  })(errorUtil || (errorUtil = {}));

  // node_modules/zod/dist/esm/v3/types.js
  var ParseInputLazyPath = class {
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
  var handleResult = (ctx, result) => {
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
  var ZodType = class {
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
  var cuidRegex = /^c[^\s-]{8,}$/i;
  var cuid2Regex = /^[0-9a-z]+$/;
  var ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
  var uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
  var nanoidRegex = /^[a-z0-9_-]{21}$/i;
  var jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
  var durationRegex = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
  var emailRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
  var _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
  var emojiRegex;
  var ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
  var ipv4CidrRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
  var ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
  var ipv6CidrRegex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
  var base64Regex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
  var base64urlRegex = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
  var dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
  var dateRegex = new RegExp(`^${dateRegexSource}$`);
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
  var ZodString = class _ZodString extends ZodType {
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
  function floatSafeRemainder(val, step) {
    const valDecCount = (val.toString().split(".")[1] || "").length;
    const stepDecCount = (step.toString().split(".")[1] || "").length;
    const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
    const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
    const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
    return valInt % stepInt / 10 ** decCount;
  }
  var ZodNumber = class _ZodNumber extends ZodType {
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
  var ZodBigInt = class _ZodBigInt extends ZodType {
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
  var ZodBoolean = class extends ZodType {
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
  var ZodDate = class _ZodDate extends ZodType {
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
  var ZodSymbol = class extends ZodType {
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
  var ZodUndefined = class extends ZodType {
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
  var ZodNull = class extends ZodType {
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
  var ZodAny = class extends ZodType {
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
  var ZodUnknown = class extends ZodType {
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
  var ZodNever = class extends ZodType {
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
  var ZodVoid = class extends ZodType {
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
  var ZodArray = class _ZodArray extends ZodType {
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
  var ZodObject = class _ZodObject extends ZodType {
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
  var ZodUnion = class extends ZodType {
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
  var getDiscriminator = (type) => {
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
  var ZodDiscriminatedUnion = class _ZodDiscriminatedUnion extends ZodType {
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
  var ZodIntersection = class extends ZodType {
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
  var ZodTuple = class _ZodTuple extends ZodType {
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
  var ZodRecord = class _ZodRecord extends ZodType {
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
  var ZodMap = class extends ZodType {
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
  var ZodSet = class _ZodSet extends ZodType {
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
  var ZodFunction = class _ZodFunction extends ZodType {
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
  var ZodLazy = class extends ZodType {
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
  var ZodLiteral = class extends ZodType {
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
  function createZodEnum(values, params) {
    return new ZodEnum({
      values,
      typeName: ZodFirstPartyTypeKind.ZodEnum,
      ...processCreateParams(params)
    });
  }
  var ZodEnum = class _ZodEnum extends ZodType {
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
  var ZodNativeEnum = class extends ZodType {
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
  var ZodPromise = class extends ZodType {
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
  var ZodEffects = class extends ZodType {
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
  var ZodOptional = class extends ZodType {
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
  var ZodNullable = class extends ZodType {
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
  var ZodDefault = class extends ZodType {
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
  var ZodCatch = class extends ZodType {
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
  var ZodNaN = class extends ZodType {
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
  var BRAND = Symbol("zod_brand");
  var ZodBranded = class extends ZodType {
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
  var ZodPipeline = class _ZodPipeline extends ZodType {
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
  var ZodReadonly = class extends ZodType {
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
  var late = {
    object: ZodObject.lazycreate
  };
  var ZodFirstPartyTypeKind;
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
  var instanceOfType = (cls, params = {
    message: `Input not instance of ${cls.name}`
  }) => custom((data) => data instanceof cls, params);
  var stringType = ZodString.create;
  var numberType = ZodNumber.create;
  var nanType = ZodNaN.create;
  var bigIntType = ZodBigInt.create;
  var booleanType = ZodBoolean.create;
  var dateType = ZodDate.create;
  var symbolType = ZodSymbol.create;
  var undefinedType = ZodUndefined.create;
  var nullType = ZodNull.create;
  var anyType = ZodAny.create;
  var unknownType = ZodUnknown.create;
  var neverType = ZodNever.create;
  var voidType = ZodVoid.create;
  var arrayType = ZodArray.create;
  var objectType = ZodObject.create;
  var strictObjectType = ZodObject.strictCreate;
  var unionType = ZodUnion.create;
  var discriminatedUnionType = ZodDiscriminatedUnion.create;
  var intersectionType = ZodIntersection.create;
  var tupleType = ZodTuple.create;
  var recordType = ZodRecord.create;
  var mapType = ZodMap.create;
  var setType = ZodSet.create;
  var functionType = ZodFunction.create;
  var lazyType = ZodLazy.create;
  var literalType = ZodLiteral.create;
  var enumType = ZodEnum.create;
  var nativeEnumType = ZodNativeEnum.create;
  var promiseType = ZodPromise.create;
  var effectsType = ZodEffects.create;
  var optionalType = ZodOptional.create;
  var nullableType = ZodNullable.create;
  var preprocessType = ZodEffects.createWithPreprocess;
  var pipelineType = ZodPipeline.create;
  var ostring = () => stringType().optional();
  var onumber = () => numberType().optional();
  var oboolean = () => booleanType().optional();
  var coerce = {
    string: ((arg) => ZodString.create({ ...arg, coerce: true })),
    number: ((arg) => ZodNumber.create({ ...arg, coerce: true })),
    boolean: ((arg) => ZodBoolean.create({
      ...arg,
      coerce: true
    })),
    bigint: ((arg) => ZodBigInt.create({ ...arg, coerce: true })),
    date: ((arg) => ZodDate.create({ ...arg, coerce: true }))
  };
  var NEVER = INVALID;

  // src/attio/schemas.ts
  var actorSchema = external_exports.object({
    type: external_exports.string().nullable(),
    id: external_exports.string().nullable()
  });
  var attributeValueSchema = external_exports.object({
    active_from: external_exports.string(),
    active_until: external_exports.string().nullable(),
    created_by_actor: actorSchema,
    attribute_type: external_exports.string()
  });
  var textAttributeSchema = attributeValueSchema.extend({
    value: external_exports.string()
  });
  var selectAttributeSchema = attributeValueSchema.extend({
    option: external_exports.object({
      id: external_exports.string(),
      title: external_exports.string()
    })
  });
  var dateAttributeSchema = attributeValueSchema.extend({
    value: external_exports.string()
    // ISO date string
  });
  var attioCompanySchema = external_exports.object({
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
  function getActiveValue(values) {
    return values?.find((v) => v.active_until === null);
  }
  function getTextValue(values) {
    const active = getActiveValue(values);
    return active?.value ?? null;
  }

  // proxy-server-modules-plugin:../../parallel/test-connection.server
  async function test_connection_default(...args) {
    return runServerFunction("parallel/test-connection.server", args);
  }

  // proxy-server-modules-plugin:../../utils/get-webhook-url.server
  async function get_webhook_url_default(...args) {
    return runServerFunction("utils/get-webhook-url.server", args);
  }

  // src/components/create-monitor-dialog.tsx
  var import_client = __toESM(require_client());

  // proxy-server-modules-plugin:../parallel/monitors/create-monitor-and-update-company.server
  async function create_monitor_and_update_company_default(...args) {
    return runServerFunction("parallel/monitors/create-monitor-and-update-company.server", args);
  }

  // src/components/create-monitor-dialog.tsx
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var cadenceOptions = [
    { label: "Hourly", value: "hourly" },
    { label: "Daily", value: "daily" },
    { label: "Weekly", value: "weekly" },
    { label: "Every Two Weeks", value: "every_two_weeks" }
  ];
  var formSchema = {
    query: import_client.Forms.string(),
    cadence: import_client.Forms.string(),
    companyRecordId: import_client.Forms.string(),
    companyName: import_client.Forms.string(),
    companyDomain: import_client.Forms.string().optional(),
    webhookUrl: import_client.Forms.string(),
    createdBy: import_client.Forms.string().optional()
  };
  function CreateMonitorDialog({
    companyRecordId,
    companyName,
    companyDomain = "",
    webhookUrl,
    createdBy = "attio-user",
    onDone
  }) {
    const companyContext = companyDomain ? `Company: ${companyName} (${companyDomain})

` : `Company: ${companyName}

`;
    const defaultQuery = `${companyContext}Extract recent news and material updates about ${companyName}. Focus on product launches, funding, partnerships, and leadership changes.`;
    const { Form, TextInput, Combobox, SubmitButton } = (0, import_client.useForm)(formSchema, {
      companyRecordId,
      companyName,
      companyDomain,
      webhookUrl,
      query: defaultQuery,
      cadence: "daily",
      createdBy
    });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      Form,
      {
        onSubmit: async (values) => {
          try {
            const { hideToast: hideCreatingToast } = await (0, import_client.showToast)({
              title: "Creating monitor...",
              dismissable: false,
              variant: "neutral"
            });
            await create_monitor_and_update_company_default(
              {
                query: values.query,
                cadence: values.cadence,
                webhook: {
                  url: values.webhookUrl,
                  event_types: [
                    "monitor.event.detected",
                    "monitor.execution.completed",
                    "monitor.execution.failed"
                  ]
                },
                metadata: {
                  company_record_id: values.companyRecordId,
                  company_name: values.companyName,
                  created_by: values.createdBy || "attio-user"
                }
              },
              values.companyRecordId
            );
            await hideCreatingToast();
            await (0, import_client.showToast)({
              title: "Monitor created",
              text: "Updates will appear in News Updates.",
              variant: "success"
            });
            onDone();
          } catch (error) {
            await (0, import_client.showToast)({
              variant: "error",
              title: "Failed to create monitor",
              text: error instanceof Error ? error.message : void 0
            });
          }
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, { label: "Query", name: "query", placeholder: "Enter monitoring query..." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Combobox, { label: "Cadence", name: "cadence", options: cadenceOptions }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_client.Button, { label: "Cancel", variant: "secondary", onClick: onDone }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitButton, { label: "Create Monitor" })
        ]
      }
    );
  }

  // src/record/actions/company-create-monitor-action.tsx
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var companyCreateMonitorAction = {
    id: "company-create-monitor-action",
    label: "Create Monitor",
    icon: "avatar_dark.png",
    objects: ["companies"],
    onTrigger: async ({ recordId }) => {
      try {
        const connectionTest = await test_connection_default();
        if (!connectionTest.success) {
          await (0, import_client2.showToast)({
            variant: "error",
            title: "Connection Error",
            text: connectionTest.message
          });
          return;
        }
        const company = await get_company_default(recordId);
        const companyName = getTextValue(company.values.name) || "this company";
        const domains = company.values.domains?.filter((d) => d.active_until === null).map((d) => d.domain).filter(Boolean) || [];
        const primaryDomain = domains[0] || "";
        let webhookUrl;
        try {
          webhookUrl = await get_webhook_url_default();
        } catch (error) {
          await (0, import_client2.showToast)({
            variant: "error",
            title: "Webhook Not Configured",
            text: error instanceof Error ? error.message : "Please remove and re-add your Parallel connection."
          });
          return;
        }
        await (0, import_client2.showDialog)({
          title: "Create Monitor",
          Dialog: ({ hideDialog }) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            CreateMonitorDialog,
            {
              companyRecordId: recordId,
              companyName,
              companyDomain: primaryDomain,
              webhookUrl,
              onDone: hideDialog
            }
          )
        });
      } catch (error) {
        await (0, import_client2.showToast)({
          variant: "error",
          title: "Error",
          text: error instanceof Error ? error.message : "Failed to load company"
        });
      }
    }
  };

  // src/record/actions/company-edit-monitor-action.tsx
  var import_client4 = __toESM(require_client());

  // src/components/edit-monitor-dialog.tsx
  var import_client3 = __toESM(require_client());

  // proxy-server-modules-plugin:../parallel/monitors/update-monitor.server
  async function update_monitor_default(...args) {
    return runServerFunction("parallel/monitors/update-monitor.server", args);
  }

  // src/components/edit-monitor-dialog.tsx
  var import_jsx_runtime3 = __toESM(require_jsx_runtime());
  var cadenceOptions2 = [
    { label: "Hourly", value: "hourly" },
    { label: "Daily", value: "daily" },
    { label: "Weekly", value: "weekly" },
    { label: "Every Two Weeks", value: "every_two_weeks" }
  ];
  var formSchema2 = {
    monitorId: import_client3.Forms.string(),
    query: import_client3.Forms.string().multiline(),
    cadence: import_client3.Forms.string()
  };
  function EditMonitorDialog({
    companyName,
    companyDomain,
    monitorIds,
    onDone
  }) {
    const monitorOptions = monitorIds.map((id) => ({
      label: id,
      value: id
    }));
    const companyContext = companyDomain ? `Company: ${companyName} (${companyDomain})

` : `Company: ${companyName}

`;
    const defaultQuery = `${companyContext}Extract recent news and material updates about ${companyName}. Focus on product launches, funding, partnerships, and leadership changes.`;
    const { Form, Combobox, TextInput, SubmitButton } = (0, import_client3.useForm)(formSchema2, {
      monitorId: "",
      query: defaultQuery,
      cadence: "daily"
    });
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      Form,
      {
        onSubmit: async (values) => {
          if (!values.monitorId) {
            await (0, import_client3.showToast)({
              variant: "error",
              title: "No monitor selected",
              text: "Please select a monitor to edit."
            });
            return;
          }
          try {
            const { hideToast: hideUpdatingToast } = await (0, import_client3.showToast)({
              title: "Updating monitor...",
              dismissable: false,
              variant: "neutral"
            });
            await update_monitor_default({
              monitorId: values.monitorId,
              query: values.query,
              cadence: values.cadence
            });
            await hideUpdatingToast();
            await (0, import_client3.showToast)({
              title: "Monitor updated",
              text: "Monitor has been updated successfully.",
              variant: "success"
            });
            onDone();
          } catch (error) {
            await (0, import_client3.showToast)({
              variant: "error",
              title: "Failed to update monitor",
              text: error instanceof Error ? error.message : void 0
            });
          }
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Combobox, { label: "Select Monitor", name: "monitorId", options: monitorOptions }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(TextInput, { label: "Query", name: "query", placeholder: "Enter monitoring query..." }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Combobox, { label: "Cadence", name: "cadence", options: cadenceOptions2 }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_client3.Button, { label: "Cancel", variant: "secondary", onClick: onDone }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(SubmitButton, { label: "Update Monitor" })
        ]
      }
    );
  }

  // src/record/actions/company-edit-monitor-action.tsx
  var import_jsx_runtime4 = __toESM(require_jsx_runtime());
  var companyEditMonitorAction = {
    id: "company-edit-monitor-action",
    label: "Edit Monitor",
    icon: "avatar_dark.png",
    objects: ["companies"],
    onTrigger: async ({ recordId }) => {
      try {
        const company = await get_company_default(recordId);
        const companyName = getTextValue(company.values.name) || "this company";
        const monitorIdsValue = getTextValue(company.values.pws_monitor_id) || "";
        const monitorIds = monitorIdsValue.split(",").map((id) => id.trim()).filter(Boolean);
        if (monitorIds.length === 0) {
          await (0, import_client4.showToast)({
            title: "No monitors found",
            text: "This company doesn't have any active monitors to edit.",
            variant: "neutral"
          });
          return;
        }
        const domains = company.values.domains?.filter((d) => d.active_until === null).map((d) => d.domain).filter(Boolean) || [];
        const primaryDomain = domains[0] || "";
        await (0, import_client4.showDialog)({
          title: "Edit Monitor",
          Dialog: ({ hideDialog }) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            EditMonitorDialog,
            {
              companyName,
              companyDomain: primaryDomain,
              monitorIds,
              onDone: hideDialog
            }
          )
        });
      } catch (error) {
        await (0, import_client4.showToast)({
          variant: "error",
          title: "Error",
          text: error instanceof Error ? error.message : "Failed to load monitors"
        });
      }
    }
  };

  // src/record/actions/company-delete-monitors-action.tsx
  var import_client6 = __toESM(require_client());

  // src/components/delete-monitors-dialog.tsx
  var import_client5 = __toESM(require_client());

  // proxy-server-modules-plugin:../parallel/monitors/delete-monitors.server
  async function delete_monitors_default(...args) {
    return runServerFunction("parallel/monitors/delete-monitors.server", args);
  }

  // src/components/delete-monitors-dialog.tsx
  var import_jsx_runtime5 = __toESM(require_jsx_runtime());
  function buildFormSchema(monitorIds) {
    const schema = {};
    for (const monitorId of monitorIds) {
      schema[monitorId] = import_client5.Forms.boolean();
    }
    return schema;
  }
  function DeleteMonitorsDialog({
    companyRecordId,
    monitorIds,
    onDone
  }) {
    const formSchema4 = buildFormSchema(monitorIds);
    const initialValues = {};
    for (const monitorId of monitorIds) {
      initialValues[monitorId] = false;
    }
    const { Form, Toggle, SubmitButton } = (0, import_client5.useForm)(formSchema4, initialValues);
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      Form,
      {
        onSubmit: async (values) => {
          try {
            const selectedMonitorIds = Object.entries(values).filter(([_id, isSelected]) => isSelected).map(([id, _isSelected]) => id);
            if (selectedMonitorIds.length === 0) {
              await (0, import_client5.showToast)({
                variant: "error",
                title: "No monitors selected",
                text: "Please select at least one monitor to delete."
              });
              return;
            }
            await (0, import_client5.showDialog)({
              title: "Confirm Deletion",
              Dialog: ({ hideDialog }) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
                  "Are you sure you want to delete ",
                  selectedMonitorIds.length,
                  " ",
                  "monitor(s)? This action cannot be undone."
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_client5.Button, { label: "Cancel", variant: "secondary", onClick: hideDialog }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                  import_client5.Button,
                  {
                    label: "Delete",
                    variant: "destructive",
                    onClick: async () => {
                      hideDialog();
                      const { hideToast: hideDeletingToast } = await (0, import_client5.showToast)({
                        title: "Deleting monitors...",
                        text: `Deleting ${selectedMonitorIds.length} monitor(s)`,
                        dismissable: false,
                        variant: "neutral"
                      });
                      const result = await delete_monitors_default({
                        companyRecordId,
                        monitorIds: selectedMonitorIds
                      });
                      await hideDeletingToast();
                      if (result.success) {
                        await (0, import_client5.showToast)({
                          title: "Monitors deleted",
                          text: `Successfully deleted ${result.deletedCount} monitor(s).`,
                          variant: "success"
                        });
                        onDone();
                      } else {
                        await (0, import_client5.showToast)({
                          title: "Deletion failed",
                          text: result.message || "Failed to delete monitors.",
                          variant: "error"
                        });
                      }
                    }
                  }
                )
              ] })
            });
          } catch (error) {
            await (0, import_client5.showToast)({
              variant: "error",
              title: "Failed to delete monitors",
              text: error instanceof Error ? error.message : void 0
            });
          }
        },
        children: [
          monitorIds.map((monitorId) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Toggle, { label: monitorId, name: monitorId }, monitorId)),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_client5.Button, { label: "Cancel", variant: "secondary", onClick: onDone }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SubmitButton, { label: "Delete Selected" })
        ]
      }
    );
  }

  // src/record/actions/company-delete-monitors-action.tsx
  var import_jsx_runtime6 = __toESM(require_jsx_runtime());
  var companyDeleteMonitorsAction = {
    id: "company-delete-monitors-action",
    label: "Delete Monitor(s)",
    icon: "avatar_dark.png",
    objects: ["companies"],
    onTrigger: async ({ recordId }) => {
      try {
        const company = await get_company_default(recordId);
        const monitorIdsValue = getTextValue(company.values.pws_monitor_id) || "";
        const monitorIds = monitorIdsValue.split(",").map((id) => id.trim()).filter(Boolean);
        if (monitorIds.length === 0) {
          await (0, import_client6.showToast)({
            title: "No monitors found",
            text: "This company doesn't have any active monitors.",
            variant: "neutral"
          });
          return;
        }
        await (0, import_client6.showDialog)({
          title: "Delete Monitors",
          Dialog: ({ hideDialog }) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            DeleteMonitorsDialog,
            {
              companyRecordId: recordId,
              monitorIds,
              onDone: hideDialog
            }
          )
        });
      } catch (error) {
        await (0, import_client6.showToast)({
          variant: "error",
          title: "Error",
          text: error instanceof Error ? error.message : "Failed to load monitors"
        });
      }
    }
  };

  // src/record/actions/company-bulk-create-monitors-action.tsx
  var import_client8 = __toESM(require_client());

  // src/components/create-bulk-monitors-dialog.tsx
  var import_client7 = __toESM(require_client());

  // proxy-server-modules-plugin:../parallel/monitors/create-bulk-monitors.server
  async function create_bulk_monitors_default(...args) {
    return runServerFunction("parallel/monitors/create-bulk-monitors.server", args);
  }

  // src/components/create-bulk-monitors-dialog.tsx
  var import_jsx_runtime7 = __toESM(require_jsx_runtime());
  var cadenceOptions3 = [
    { label: "Hourly", value: "hourly" },
    { label: "Daily", value: "daily" },
    { label: "Weekly", value: "weekly" },
    { label: "Every Two Weeks", value: "every_two_weeks" }
  ];
  var formSchema3 = {
    companyRecordIds: import_client7.Forms.string(),
    webhookUrl: import_client7.Forms.string(),
    createdBy: import_client7.Forms.string().optional(),
    executiveLeadership: import_client7.Forms.boolean(),
    productAnnouncements: import_client7.Forms.boolean(),
    positiveMentions: import_client7.Forms.boolean(),
    negativeMentions: import_client7.Forms.boolean(),
    conferencesEvents: import_client7.Forms.boolean(),
    officeOpenings: import_client7.Forms.boolean(),
    customQuery: import_client7.Forms.string().multiline().optional(),
    cadence: import_client7.Forms.string()
  };
  function CreateBulkMonitorsDialog({
    companyRecordIds,
    webhookUrl,
    createdBy = "attio-user",
    onDone
  }) {
    const { Form, Toggle, TextInput, Combobox, SubmitButton } = (0, import_client7.useForm)(formSchema3, {
      companyRecordIds: companyRecordIds.join(","),
      webhookUrl,
      createdBy,
      executiveLeadership: false,
      productAnnouncements: false,
      positiveMentions: false,
      negativeMentions: false,
      conferencesEvents: false,
      officeOpenings: false,
      customQuery: "",
      cadence: "daily"
    });
    const totalCompanies = companyRecordIds.length;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
      Form,
      {
        onSubmit: async (values) => {
          try {
            const selectedTemplatesList = [];
            if (values.executiveLeadership)
              selectedTemplatesList.push("executive_leadership");
            if (values.productAnnouncements)
              selectedTemplatesList.push("product_announcements");
            if (values.positiveMentions) selectedTemplatesList.push("positive_mentions");
            if (values.negativeMentions) selectedTemplatesList.push("negative_mentions");
            if (values.conferencesEvents) selectedTemplatesList.push("conferences_events");
            if (values.officeOpenings) selectedTemplatesList.push("office_openings");
            if (selectedTemplatesList.length === 0 && !values.customQuery) {
              await (0, import_client7.showToast)({
                variant: "error",
                title: "No templates selected",
                text: "Please select at least one template or enter a custom query."
              });
              return;
            }
            const totalMonitors = selectedTemplatesList.length + (values.customQuery ? 1 : 0);
            const { hideToast: hideCreatingToast } = await (0, import_client7.showToast)({
              title: "Creating monitors...",
              text: `Creating ${totalMonitors} monitors for ${totalCompanies} companies`,
              dismissable: false,
              variant: "neutral"
            });
            const result = await create_bulk_monitors_default({
              companyRecordIds: values.companyRecordIds.split(","),
              selectedTemplates: selectedTemplatesList,
              customQuery: values.customQuery || void 0,
              cadence: values.cadence,
              webhookUrl: values.webhookUrl,
              createdBy: values.createdBy || "attio-user"
            });
            await hideCreatingToast();
            const successCount = result.results.reduce(
              (sum, r) => sum + r.monitorIds.length,
              0
            );
            const errorCount = result.results.reduce(
              (sum, r) => sum + (r.errors?.length || 0),
              0
            );
            if (errorCount === 0) {
              await (0, import_client7.showToast)({
                title: "Monitors created",
                text: `Successfully created ${successCount} monitors for ${totalCompanies} companies.`,
                variant: "success"
              });
            } else {
              await (0, import_client7.showToast)({
                title: "Monitors partially created",
                text: `Created ${successCount} monitors. ${errorCount} failed.`,
                variant: "warning"
              });
            }
            onDone();
          } catch (error) {
            await (0, import_client7.showToast)({
              variant: "error",
              title: "Failed to create monitors",
              text: error instanceof Error ? error.message : void 0
            });
          }
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Toggle, { label: "Executive Leadership Changes", name: "executiveLeadership" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Toggle, { label: "New Product Announcements", name: "productAnnouncements" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Toggle, { label: "Positive Mentions in Media or Socials", name: "positiveMentions" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Toggle, { label: "Negative Mentions in Media or Socials", name: "negativeMentions" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Toggle, { label: "Conferences or Events", name: "conferencesEvents" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Toggle, { label: "New Office Openings", name: "officeOpenings" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            TextInput,
            {
              label: "Custom Query (Optional)",
              name: "customQuery",
              placeholder: "Enter custom monitoring query..."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Combobox, { label: "Cadence", name: "cadence", options: cadenceOptions3 }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_client7.Button, { label: "Cancel", variant: "secondary", onClick: onDone }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(SubmitButton, { label: "Create Monitors" })
        ]
      }
    );
  }

  // src/record/actions/company-bulk-create-monitors-action.tsx
  var import_jsx_runtime8 = __toESM(require_jsx_runtime());
  var companyBulkCreateMonitorsAction = {
    id: "company-bulk-create-monitors-action",
    label: "Monitor Companies",
    icon: "monitor_light.png",
    objects: ["companies"],
    onTrigger: async ({ recordIds }) => {
      try {
        if (recordIds.length > 50) {
          await (0, import_client8.showToast)({
            variant: "error",
            title: "Too many companies selected",
            text: "Please select 50 or fewer companies at a time to avoid rate limiting issues."
          });
          return;
        }
        const connectionTest = await test_connection_default();
        if (!connectionTest.success) {
          await (0, import_client8.showToast)({
            variant: "error",
            title: "Connection Error",
            text: connectionTest.message
          });
          return;
        }
        let webhookUrl;
        try {
          webhookUrl = await get_webhook_url_default();
        } catch (_error) {
          await (0, import_client8.showToast)({
            variant: "error",
            title: "Webhook Not Configured",
            text: "Please go to Settings \u2192 Integrations \u2192 Remove Parallel, then re-add it to register the webhook."
          });
          return;
        }
        await (0, import_client8.showDialog)({
          title: "Monitor Multiple Companies",
          Dialog: ({ hideDialog }) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            CreateBulkMonitorsDialog,
            {
              companyRecordIds: recordIds,
              webhookUrl,
              onDone: hideDialog
            }
          )
        });
      } catch (error) {
        await (0, import_client8.showToast)({
          variant: "error",
          title: "Error",
          text: error instanceof Error ? error.message : "Failed to load companies"
        });
      }
    }
  };

  // src/app.ts
  var app = {
    record: {
      /** @see https://docs.attio.com/sdk/entry-points/record-action  */
      actions: [
        companyCreateMonitorAction,
        companyEditMonitorAction,
        companyDeleteMonitorsAction
      ],
      /** @see https://docs.attio.com/sdk/entry-points/bulk-record-action */
      bulkActions: [companyBulkCreateMonitorsAction],
      /** @see https://docs.attio.com/sdk/entry-points/record-widget */
      widgets: []
    },
    callRecording: {
      /** @see https://docs.attio.com/sdk/entry-points/call-recording-insight-text-selection-action */
      insight: {
        textActions: []
      },
      /** @see https://docs.attio.com/sdk/entry-points/call-recording-summary-text-selection-action */
      summary: {
        textActions: []
      },
      /** @see https://docs.attio.com/sdk/entry-points/call-recording-transcript-text-selection-action */
      transcript: {
        textActions: []
      }
    }
  };

  // src/assets/avatar_dark.png
  var avatar_dark_default = "data:image/png;base64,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";

  // src/assets/avatar_light.png
  var avatar_light_default = "data:image/png;base64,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";

  // src/assets/icon.png
  var icon_default = "data:image/png;base64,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";

  // src/assets/monitor.png
  var monitor_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAABmJLR0QA/wD/AP+gvaeTAAACKElEQVRYhc2XTWsTURSG32MlzcK6ctGIX1QhS0UjulD3rlT0d2jxN+imoBtX/gG7EFEQVwoiCK1WFIIKgkFahbpxUyKmsfRxkQm9OZlJZm6a4gt3cc6c9wPuvZOJKQLApKSqpANJ64ekL2a2HqNXxPgs8BBYox9rybMz4zCeAuaBzRRjj03gAbBnu8wrQD2HsUcdqIxqXgYWMgyWgWfJWsmYWaBzXqID3E4RXQLOp8xeAN6lzN+KNZ8Gmk7sKVAewCknMyGawHRMgFkntEKOg0XnwH533NmYAC+cyPUC3BuO+zwmgD9YRwtwjznuctasZQiYpJakUrcladLM/uYMUEr4Xf22pLKZ4Wd3ZWiUA3NJauU1lyQza0sKX8slSanXMSvAXlc385oH+O3qqSIBjrh6NSLAT1cfLhLguKsbEQG+DtEcGOCiq99EBHg7RDMdQBVou2t0sqg7cNpprAPVYaQJ4JUj1ouaB3ofndZLYGIQ4R79uDRCgCspevezhq+lDD+KNQ90n6ToXu0+t2BwSVIt4G5Iuqn+61QUFUl3JO0Oeu/N7JQP0JA0M6JZXnwzsxmp9xp+3iFzSfrU1wH20/87Pg6sAoe6vuZDSLos6Zx692w7sCHptaTHZhbzav9PAMzR+c5bBA4mazHpzY3bvOb2s5GsELXhSlsYdZ936tpugc5ftCzM70SAEnAXaAXGf5JeabhCL1I/SnMG2SfpRFJ+MLNfMTr/AJpDmJme9gUzAAAAAElFTkSuQmCC";

  // src/assets/monitor_light.png
  var monitor_light_default = "data:image/png;base64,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";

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

  // ../../../../private/var/folders/_r/sbwsglk12rb7g7gxhv60fmx80000gp/T/tmp-26293-0JQbi7EChiv0-.js
  registerSettingsSchema(app_settings_default);
  var recordActions = app?.record?.actions;
  var bulkRecordActions = app?.record?.bulkActions;
  var recordWidgets = app?.record?.widgets;
  var callRecordingInsights = app?.callRecording?.insight?.textActions;
  var callRecordingSummaries = app?.callRecording?.summary?.textActions;
  var callRecordingTranscripts = app?.callRecording?.transcript?.textActions;
  var workflowStepBlocks = app?.workflow?.blocks?.steps;
  var workflowTriggerBlocks = app?.workflow?.blocks?.triggers;
  var workspaceSettings = app?.settings?.workspace;
  registerSurfaces({
    "record-action": Array.isArray(recordActions) ? recordActions : [],
    "bulk-record-action": Array.isArray(bulkRecordActions) ? bulkRecordActions : [],
    "record-widget": Array.isArray(recordWidgets) ? recordWidgets : [],
    "call-recording-insight-text-selection-action": Array.isArray(callRecordingInsights) ? callRecordingInsights : [],
    "call-recording-summary-text-selection-action": Array.isArray(callRecordingSummaries) ? callRecordingSummaries : [],
    "call-recording-transcript-text-selection-action": Array.isArray(callRecordingTranscripts) ? callRecordingTranscripts : [],
    "workflow-block": [
      ...Array.isArray(workflowStepBlocks) ? workflowStepBlocks.map((block) => ({ type: "step", id: block.id, block })) : [],
      ...Array.isArray(workflowTriggerBlocks) ? workflowTriggerBlocks.map((block) => ({ type: "trigger", id: block.id, block })) : []
    ],
    "workspace-settings": workspaceSettings ? [workspaceSettings] : []
  });
  var assets = [];
  assets.push({ name: "avatar_dark.png", data: avatar_dark_default });
  assets.push({ name: "avatar_light.png", data: avatar_light_default });
  assets.push({ name: "icon.png", data: icon_default });
  assets.push({ name: "monitor.png", data: monitor_default });
  assets.push({ name: "monitor_light.png", data: monitor_light_default });
  registerAssets(assets);
})();
/*! Bundled license information:

react/cjs/react-jsx-runtime.development.js:
  (**
   * @license React
   * react-jsx-runtime.development.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
