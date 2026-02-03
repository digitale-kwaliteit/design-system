import{j as n}from"./jsx-runtime-BYYWji4R.js";import{useMDXComponents as i}from"./index-DUy19JZU.js";import{M as l}from"./index-C45hTSO6.js";import"./index-ClcD9ViR.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./iframe-DxXsCBdh.js";import"./index-BUAr5TKG.js";import"./index-Bhelpi4i.js";import"./index-DrFu-skq.js";function s(r){const e={code:"code",h1:"h1",h2:"h2",li:"li",strong:"strong",ul:"ul",...i(),...r.components};return n.jsxs(n.Fragment,{children:[n.jsx(l,{title:"Componenten/ErrorSummary/Toegankelijkheid (WCAG/EN301549)"}),`
`,n.jsx(e.h1,{id:"toegankelijkheid--errorsummary",children:"Toegankelijkheid — ErrorSummary"}),`
`,n.jsx(e.h2,{id:"wcag-22-aa-mapping-met-testcases",children:"WCAG 2.2 AA mapping (met testcases)"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"3.3.1 Error Identification"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Test: errors staan in summary én bij velden."}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"3.3.3 Error Suggestion"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Test: foutmelding bevat herstel‑instructie."}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"2.4.3 Focus Order"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Test: na submit met errors krijgt summary focus (",n.jsx(e.code,{children:"tabindex=-1"})," + ",n.jsx(e.code,{children:"focus()"}),")."]}),`
`]}),`
`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"4.1.3 Status Messages"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Test: summary wordt aangekondigd via ",n.jsx(e.code,{children:'role="alert"'}),"."]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(e.h2,{id:"en-301-549-mapping-indicatief",children:"EN 301 549 mapping (indicatief)"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"9.3.3.1"}),", ",n.jsx(e.strong,{children:"9.3.3.3"}),", ",n.jsx(e.strong,{children:"9.2.4.3"}),", ",n.jsx(e.strong,{children:"9.4.1.3"})]}),`
`]}),`
`,n.jsx(e.h2,{id:"keyboard-spec",children:"Keyboard spec"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Focus komt op de summary na submit."}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"Tab"})," doorloopt de foutlinks."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"Enter"})," op link springt naar het veld en zet focus op het veld."]}),`
`]}),`
`,n.jsx(e.h2,{id:"aria-spec",children:"ARIA spec"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:'role="alert"'})," (enige live‑region in het formulier)"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"aria-labelledby"})," verwijst naar de titel"]}),`
`]})]})}function u(r={}){const{wrapper:e}={...i(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(s,{...r})}):s(r)}export{u as default};
