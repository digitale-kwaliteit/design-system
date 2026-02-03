import{j as e}from"./jsx-runtime-BYYWji4R.js";import{useMDXComponents as t}from"./index-DUy19JZU.js";import{M as i}from"./index-C45hTSO6.js";import"./index-ClcD9ViR.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./iframe-DxXsCBdh.js";import"./index-BUAr5TKG.js";import"./index-Bhelpi4i.js";import"./index-DrFu-skq.js";function r(n){const o={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",ul:"ul",...t(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{title:"Componenten/FormField"}),`
`,e.jsx(o.h1,{id:"formfield",children:"FormField"}),`
`,e.jsx(o.p,{children:"Wrapper die label, helptekst, input en fouttekst consistent samenbrengt."}),`
`,e.jsx(o.h2,{id:"how-to-use-in-cms",children:"How to use in CMS"}),`
`,e.jsx(o.pre,{children:e.jsx(o.code,{className:"language-html",children:`<div class="gov-form-field gov-form-field--error">
  <label class="gov-label" for="postcode">Postcode</label>
  <p class="gov-helptext" id="postcode-help">Bijvoorbeeld 1234 AB</p>
  <input
    class="gov-input"
    id="postcode"
    name="postcode"
    aria-describedby="postcode-help postcode-error"
    aria-invalid="true"
  />
  <p class="gov-errortext" id="postcode-error">Vul een geldige postcode in.</p>
</div>
`})}),`
`,e.jsx(o.h2,{id:"how-to-use-in-react",children:"How to use in React"}),`
`,e.jsx(o.pre,{children:e.jsx(o.code,{className:"language-tsx",children:`import { FormField, TextInput } from '@gov-ds/react';
import '@gov-ds/react/styles.css';

<FormField
  id="postcode"
  label="Postcode"
  helpText="Bijvoorbeeld 1234 AB"
  errorText="Vul een geldige postcode in."
>
  <TextInput />
</FormField>;
`})}),`
`,e.jsx(o.h2,{id:"tokens-gebruikt",children:"Tokens gebruikt"}),`
`,e.jsxs(o.ul,{children:[`
`,e.jsx(o.li,{children:e.jsx(o.code,{children:"--component-form-layout-field-gap"})}),`
`,e.jsx(o.li,{children:e.jsx(o.code,{children:"--component-form-layout-error-gap"})}),`
`,e.jsx(o.li,{children:e.jsx(o.code,{children:"--component-form-error-border"})}),`
`,e.jsx(o.li,{children:e.jsx(o.code,{children:"--component-form-error-text"})}),`
`,e.jsx(o.li,{children:e.jsx(o.code,{children:"--component-form-label-text"})}),`
`,e.jsx(o.li,{children:e.jsx(o.code,{children:"--component-form-label-required-mark"})}),`
`]})]})}function u(n={}){const{wrapper:o}={...t(),...n.components};return o?e.jsx(o,{...n,children:e.jsx(r,{...n})}):r(n)}export{u as default};
