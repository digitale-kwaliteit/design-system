import{j as e}from"./jsx-runtime-BYYWji4R.js";import{useMDXComponents as s}from"./index-DUy19JZU.js";import{M as l}from"./index-C45hTSO6.js";import"./index-ClcD9ViR.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./iframe-DxXsCBdh.js";import"./index-BUAr5TKG.js";import"./index-Bhelpi4i.js";import"./index-DrFu-skq.js";function i(r){const n={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",ul:"ul",...s(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{title:"Componenten/ErrorSummary"}),`
`,e.jsx(n.h1,{id:"errorsummary",children:"ErrorSummary"}),`
`,e.jsx(n.p,{children:"Overzicht van fouten boven het formulier. Stuurt focus naar de summary en biedt links naar velden."}),`
`,e.jsx(n.h2,{id:"gebruik",children:"Gebruik"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Plaats direct boven het formulier."}),`
`,e.jsx(n.li,{children:"Gebruik bij submit met meerdere fouten."}),`
`]}),`
`,e.jsx(n.h2,{id:"how-to-use-in-cms",children:"How to use in CMS"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<div class="gov-error-summary" role="alert" aria-labelledby="error-title" tabindex="-1">
  <h2 id="error-title" class="gov-error-summary__title">Controleer de invoer</h2>
  <ul class="gov-error-summary__list">
    <li><a href="#email">Vul een geldig e-mailadres in.</a></li>
    <li><a href="#postcode">Vul een geldige postcode in.</a></li>
  </ul>
</div>

<script>
  document.querySelector('.gov-error-summary')?.focus();
<\/script>
`})}),`
`,e.jsx(n.h2,{id:"how-to-use-in-react",children:"How to use in React"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { ErrorSummary } from '@gov-ds/react';
import '@gov-ds/react/styles.css';

<ErrorSummary
  errors={[
    { id: 'e1', fieldId: 'email', message: 'Vul een geldig e-mailadres in.' },
    { id: 'e2', fieldId: 'postcode', message: 'Vul een geldige postcode in.' },
  ]}
/>;
`})}),`
`,e.jsx(n.h2,{id:"tokens-gebruikt",children:"Tokens gebruikt"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--semantic-error-inline-border"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--semantic-surface-subtle"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--primitives-space-16"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--primitives-radius-8"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--semantic-focus-ring"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--semantic-focus-width"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--semantic-focus-offset"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--semantic-error-inline-text"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--primitives-space-8"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"--semantic-text-default"})}),`
`]}),`
`,e.jsx(n.h2,{id:"microcopy-nl-overheid-stijl",children:"Microcopy (NL overheid stijl)"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:'Titel: "Controleer de invoer"'}),`
`,e.jsx(n.li,{children:'Fout: "Vul een geldig e-mailadres in."'}),`
`]}),`
`,e.jsx(n.h2,{id:"threat-aware-notes",children:"Threat-aware notes"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Geen account‑enumeration in foutmeldingen."}),`
`,e.jsx(n.li,{children:"Geen technische foutdetails in de UI."}),`
`]})]})}function j(r={}){const{wrapper:n}={...s(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(i,{...r})}):i(r)}export{j as default};
