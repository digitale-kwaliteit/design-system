"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  Alert: () => Alert,
  Button: () => Button,
  Card: () => Card,
  Checkbox: () => Checkbox,
  ErrorSummary: () => ErrorSummary,
  ErrorText: () => ErrorText,
  FormField: () => FormField,
  HelpText: () => HelpText,
  Label: () => Label,
  Link: () => Link,
  Radio: () => Radio,
  Select: () => Select,
  Tabs: () => Tabs,
  TextInput: () => TextInput,
  Textfield: () => Textfield
});
module.exports = __toCommonJS(index_exports);

// src/components/Button/Button.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function Button({ className, type = "button", children, ...props }) {
  const classes = ["gov-ds-button", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: classes, type, ...props, children });
}

// src/components/Link/Link.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function Link({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { "data-gov-ds-component": "link", children });
}

// src/components/Textfield/Textfield.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function Textfield({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { "data-gov-ds-component": "textfield", children });
}

// src/components/Checkbox/Checkbox.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function Checkbox({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { "data-gov-ds-component": "checkbox", children });
}

// src/components/Radio/Radio.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function Radio({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { "data-gov-ds-component": "radio", children });
}

// src/components/Select/Select.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function Select({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { "data-gov-ds-component": "select", children });
}

// src/components/Alert/Alert.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
function Alert({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { "data-gov-ds-component": "alert", children });
}

// src/components/Card/Card.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function Card({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { "data-gov-ds-component": "card", children });
}

// src/components/Tabs/Tabs.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
function Tabs({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { "data-gov-ds-component": "tabs", children });
}

// src/components/FormField/Label.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
function Label({ children, requiredIndicator, className, ...props }) {
  const classes = ["gov-label", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("label", { className: classes, ...props, children: [
    children,
    requiredIndicator ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "gov-label__required", children: "*" }) : null
  ] });
}

// src/components/FormField/HelpText.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
function HelpText({ className, ...props }) {
  const classes = ["gov-helptext", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: classes, ...props });
}

// src/components/FormField/ErrorText.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
function ErrorText({ className, ...props }) {
  const classes = ["gov-errortext", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: classes, ...props });
}

// src/components/FormField/TextInput.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
function TextInput({ className, type = "text", ...props }) {
  const classes = ["gov-input", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("input", { className: classes, type, ...props });
}

// src/components/FormField/FormField.tsx
var import_react = __toESM(require("react"), 1);
var import_jsx_runtime14 = require("react/jsx-runtime");
function FormField({
  id,
  label,
  helpText,
  errorText,
  required,
  disabled,
  readOnly,
  children
}) {
  const helpId = helpText ? `${id}-help` : void 0;
  const errorId = errorText ? `${id}-error` : void 0;
  const describedBy = [helpId, errorId].filter(Boolean).join(" ") || void 0;
  const hasError = Boolean(errorText);
  const validChild = import_react.default.isValidElement(children) ? children : null;
  const inputElement = validChild ? import_react.default.cloneElement(validChild, {
    id: validChild.props.id ?? id,
    "aria-describedby": describedBy,
    "aria-invalid": hasError || void 0,
    disabled: validChild.props.disabled ?? disabled,
    readOnly: validChild.props.readOnly ?? readOnly
  }) : children ?? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
    TextInput,
    {
      id,
      "aria-describedby": describedBy,
      "aria-invalid": hasError || void 0,
      disabled,
      readOnly
    }
  );
  const wrapperClass = ["gov-form-field", hasError ? "gov-form-field--error" : null].filter(Boolean).join(" ");
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: wrapperClass, children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Label, { htmlFor: id, requiredIndicator: required, children: label }),
    helpText ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(HelpText, { id: helpId, children: helpText }) : null,
    inputElement,
    errorText ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(ErrorText, { id: errorId, children: errorText }) : null
  ] });
}

// src/components/ErrorSummary/ErrorSummary.tsx
var import_react2 = require("react");
var import_jsx_runtime15 = require("react/jsx-runtime");
function ErrorSummary({
  title = "Controleer de invoer",
  errors,
  focusOnMount = true
}) {
  const ref = (0, import_react2.useRef)(null);
  const titleId = (0, import_react2.useId)();
  (0, import_react2.useEffect)(() => {
    if (focusOnMount && errors.length > 0) {
      ref.current?.focus();
    }
  }, [focusOnMount, errors.length]);
  const handleClick = (fieldId) => {
    const target = document.getElementById(fieldId);
    if (target) {
      target.focus();
    }
  };
  if (errors.length === 0) {
    return null;
  }
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
    "div",
    {
      className: "gov-error-summary",
      role: "alert",
      "aria-live": "assertive",
      "aria-labelledby": titleId,
      tabIndex: -1,
      ref,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h2", { className: "gov-error-summary__title", id: titleId, children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("ul", { className: "gov-error-summary__list", children: errors.map((error) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("a", { href: `#${error.fieldId}`, onClick: () => handleClick(error.fieldId), children: error.message }) }, error.id)) })
      ]
    }
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Alert,
  Button,
  Card,
  Checkbox,
  ErrorSummary,
  ErrorText,
  FormField,
  HelpText,
  Label,
  Link,
  Radio,
  Select,
  Tabs,
  TextInput,
  Textfield
});
//# sourceMappingURL=index.cjs.map