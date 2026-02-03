import{j as e}from"./jsx-runtime-BYYWji4R.js";import{useMDXComponents as r}from"./index-DUy19JZU.js";import{M as o}from"./index-C45hTSO6.js";import"./index-ClcD9ViR.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./iframe-DxXsCBdh.js";import"./index-BUAr5TKG.js";import"./index-Bhelpi4i.js";import"./index-DrFu-skq.js";function l(i){const n={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",ul:"ul",...r(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{title:"Componenten/TextInput"}),`
`,e.jsx(n.h1,{id:"textinput",children:"TextInput"}),`
`,e.jsxs(n.p,{children:["Basis‑input voor vrije tekst. Gebruik binnen ",e.jsx(n.code,{children:"FormField"})," voor consistente label‑ en foutafhandeling."]}),`
`,e.jsx(n.h2,{id:"gebruik",children:"Gebruik"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Gebruik voor korte vrije tekst (naam, plaats, e‑mail)."}),`
`,e.jsxs(n.li,{children:["Gebruik passende ",e.jsx(n.code,{children:"type"})," attributen (bijv. ",e.jsx(n.code,{children:"email"}),", ",e.jsx(n.code,{children:"tel"}),")."]}),`
`]}),`
`,e.jsx(n.h2,{id:"how-to-use-in-cms",children:"How to use in CMS"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<div class="gov-form-field">
  <label class="gov-label" for="email">E-mailadres</label>
  <p class="gov-helptext" id="email-help">We gebruiken dit alleen voor bevestiging.</p>
  <input
    class="gov-input"
    id="email"
    name="email"
    type="email"
    aria-describedby="email-help"
  />
</div>
`})}),`
`,e.jsx(n.h2,{id:"how-to-use-in-react",children:"How to use in React"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { FormField, TextInput } from '@gov-ds/react';
import '@gov-ds/react/styles.css';

<FormField id="email" label="E-mailadres" helpText="We gebruiken dit alleen voor bevestiging.">
  <TextInput type="email" />
</FormField>;
`})}),`
`,e.jsx(n.h2,{id:"tokens-gebruikt",children:"Tokens gebruikt"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--component-input-radius"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--component-input-padding-x"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--component-input-padding-y"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--component-input-background-default"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--component-input-background-readonly"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--component-input-background-disabled"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--component-input-text-default"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--component-input-text-placeholder"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--component-input-text-disabled"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--component-input-border-default"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--component-input-border-hover"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--component-input-border-focus"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--component-input-border-error"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--component-input-focus-ring"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--component-input-focus-width"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--component-input-focus-offset"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--primitives-opacity-disabled"})}),`
`]}),`
`,e.jsx(n.h2,{id:"microcopy-nl-overheid-stijl",children:"Microcopy (NL overheid stijl)"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:'Help: "We gebruiken dit alleen voor bevestiging."'}),`
`,e.jsx(n.li,{children:'Error: "Vul een geldig e-mailadres in."'}),`
`,e.jsx(n.li,{children:'Label: "E-mailadres"'}),`
`]}),`
`,e.jsx(n.h2,{id:"threat-aware-notes",children:"Threat-aware notes"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Gebruik neutrale fouten om account‑enumeration te voorkomen."}),`
`,e.jsx(n.li,{children:"Geef geen technische validatieregels prijs."}),`
`]})]})}function u(i={}){const{wrapper:n}={...r(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(l,{...i})}):l(i)}export{u as default};
