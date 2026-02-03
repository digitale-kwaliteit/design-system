import{j as e}from"./jsx-runtime-BYYWji4R.js";import{useMDXComponents as r}from"./index-DUy19JZU.js";import{M as l}from"./index-C45hTSO6.js";import"./index-ClcD9ViR.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./iframe-DxXsCBdh.js";import"./index-BUAr5TKG.js";import"./index-Bhelpi4i.js";import"./index-DrFu-skq.js";function s(i){const n={code:"code",h1:"h1",h2:"h2",li:"li",strong:"strong",ul:"ul",...r(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{title:"Componenten/TextInput/Toegankelijkheid (WCAG/EN301549)"}),`
`,e.jsx(n.h1,{id:"toegankelijkheid--textinput",children:"Toegankelijkheid — TextInput"}),`
`,e.jsx(n.h2,{id:"wcag-22-aa-mapping-met-testcases",children:"WCAG 2.2 AA mapping (met testcases)"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"1.3.1 Info and Relationships"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Test: ",e.jsx(n.code,{children:"label"})," is gekoppeld via ",e.jsx(n.code,{children:"for"})," ↔ ",e.jsx(n.code,{children:"id"}),"."]}),`
`]}),`
`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"1.3.5 Identify Input Purpose"})," (indien van toepassing)",`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Test: ",e.jsx(n.code,{children:"autocomplete"})," is ingesteld voor bekende velden (bijv. ",e.jsx(n.code,{children:"email"}),")."]}),`
`]}),`
`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"2.4.7 Focus Visible"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Test: toetsenbordfocus toont duidelijke focus‑ring."}),`
`]}),`
`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"3.3.1 Error Identification"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Test: bij fout is ",e.jsx(n.code,{children:'aria-invalid="true"'})," en fouttekst zichtbaar."]}),`
`]}),`
`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"3.3.2 Labels or Instructions"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Test: label + helptekst gekoppeld via ",e.jsx(n.code,{children:"aria-describedby"}),"."]}),`
`]}),`
`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"4.1.2 Name, Role, Value"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Test: screenreader leest label en status correct uit."}),`
`]}),`
`]}),`
`]}),`
`,e.jsx(n.h2,{id:"en-301-549-mapping-indicatief",children:"EN 301 549 mapping (indicatief)"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"9.1.3.1"}),", ",e.jsx(n.strong,{children:"9.1.3.5"}),", ",e.jsx(n.strong,{children:"9.2.4.7"}),", ",e.jsx(n.strong,{children:"9.3.3.1"}),", ",e.jsx(n.strong,{children:"9.3.3.2"}),", ",e.jsx(n.strong,{children:"9.4.1.2"})]}),`
`]}),`
`,e.jsx(n.h2,{id:"keyboard-spec",children:"Keyboard spec"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"Tab"})," focust de input"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"Shift+Tab"})," naar het vorige element"]}),`
`]}),`
`,e.jsx(n.h2,{id:"aria-spec",children:"ARIA spec"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"aria-describedby"})," combineert help + error"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:'aria-invalid="true"'})," alleen bij error"]}),`
`]})]})}function p(i={}){const{wrapper:n}={...r(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(s,{...i})}):s(i)}export{p as default};
