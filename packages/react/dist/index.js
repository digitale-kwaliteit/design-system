// src/components/Button/Button.tsx
import { jsx } from "react/jsx-runtime";
function Button({ className, type = "button", children, ...props }) {
  const classes = ["gov-ds-button", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx("button", { className: classes, type, ...props, children });
}

// src/components/Link/Link.tsx
import { jsx as jsx2 } from "react/jsx-runtime";
function Link({ children }) {
  return /* @__PURE__ */ jsx2("div", { "data-gov-ds-component": "link", children });
}

// src/components/Textfield/Textfield.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
function Textfield({ children }) {
  return /* @__PURE__ */ jsx3("div", { "data-gov-ds-component": "textfield", children });
}

// src/components/Checkbox/Checkbox.tsx
import { jsx as jsx4 } from "react/jsx-runtime";
function Checkbox({ children }) {
  return /* @__PURE__ */ jsx4("div", { "data-gov-ds-component": "checkbox", children });
}

// src/components/Radio/Radio.tsx
import { jsx as jsx5 } from "react/jsx-runtime";
function Radio({ children }) {
  return /* @__PURE__ */ jsx5("div", { "data-gov-ds-component": "radio", children });
}

// src/components/Select/Select.tsx
import { jsx as jsx6 } from "react/jsx-runtime";
function Select({ children }) {
  return /* @__PURE__ */ jsx6("div", { "data-gov-ds-component": "select", children });
}

// src/components/Alert/Alert.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
function Alert({ children }) {
  return /* @__PURE__ */ jsx7("div", { "data-gov-ds-component": "alert", children });
}

// src/components/Card/Card.tsx
import { jsx as jsx8 } from "react/jsx-runtime";
function Card({ children }) {
  return /* @__PURE__ */ jsx8("div", { "data-gov-ds-component": "card", children });
}

// src/components/Tabs/Tabs.tsx
import { jsx as jsx9 } from "react/jsx-runtime";
function Tabs({ children }) {
  return /* @__PURE__ */ jsx9("div", { "data-gov-ds-component": "tabs", children });
}

// src/components/FormField/Label.tsx
import { jsx as jsx10, jsxs } from "react/jsx-runtime";
function Label({ children, requiredIndicator, className, ...props }) {
  const classes = ["gov-label", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs("label", { className: classes, ...props, children: [
    children,
    requiredIndicator ? /* @__PURE__ */ jsx10("span", { className: "gov-label__required", children: "*" }) : null
  ] });
}

// src/components/FormField/HelpText.tsx
import { jsx as jsx11 } from "react/jsx-runtime";
function HelpText({ className, ...props }) {
  const classes = ["gov-helptext", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx11("p", { className: classes, ...props });
}

// src/components/FormField/ErrorText.tsx
import { jsx as jsx12 } from "react/jsx-runtime";
function ErrorText({ className, ...props }) {
  const classes = ["gov-errortext", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx12("p", { className: classes, ...props });
}

// src/components/FormField/TextInput.tsx
import { jsx as jsx13 } from "react/jsx-runtime";
function TextInput({ className, type = "text", ...props }) {
  const classes = ["gov-input", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx13("input", { className: classes, type, ...props });
}

// src/components/FormField/FormField.tsx
import React from "react";
import { jsx as jsx14, jsxs as jsxs2 } from "react/jsx-runtime";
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
  const validChild = React.isValidElement(children) ? children : null;
  const inputElement = validChild ? React.cloneElement(validChild, {
    id: validChild.props.id ?? id,
    "aria-describedby": describedBy,
    "aria-invalid": hasError || void 0,
    disabled: validChild.props.disabled ?? disabled,
    readOnly: validChild.props.readOnly ?? readOnly
  }) : children ?? /* @__PURE__ */ jsx14(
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
  return /* @__PURE__ */ jsxs2("div", { className: wrapperClass, children: [
    /* @__PURE__ */ jsx14(Label, { htmlFor: id, requiredIndicator: required, children: label }),
    helpText ? /* @__PURE__ */ jsx14(HelpText, { id: helpId, children: helpText }) : null,
    inputElement,
    errorText ? /* @__PURE__ */ jsx14(ErrorText, { id: errorId, children: errorText }) : null
  ] });
}

// src/components/ErrorSummary/ErrorSummary.tsx
import { useEffect, useRef, useId } from "react";
import { jsx as jsx15, jsxs as jsxs3 } from "react/jsx-runtime";
function ErrorSummary({
  title = "Controleer de invoer",
  errors,
  focusOnMount = true
}) {
  const ref = useRef(null);
  const titleId = useId();
  useEffect(() => {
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
  return /* @__PURE__ */ jsxs3(
    "div",
    {
      className: "gov-error-summary",
      role: "alert",
      "aria-live": "assertive",
      "aria-labelledby": titleId,
      tabIndex: -1,
      ref,
      children: [
        /* @__PURE__ */ jsx15("h2", { className: "gov-error-summary__title", id: titleId, children: title }),
        /* @__PURE__ */ jsx15("ul", { className: "gov-error-summary__list", children: errors.map((error) => /* @__PURE__ */ jsx15("li", { children: /* @__PURE__ */ jsx15("a", { href: `#${error.fieldId}`, onClick: () => handleClick(error.fieldId), children: error.message }) }, error.id)) })
      ]
    }
  );
}
export {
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
};
//# sourceMappingURL=index.js.map