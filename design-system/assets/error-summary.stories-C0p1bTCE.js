import{j as e}from"./jsx-runtime-BYYWji4R.js";import{E as t,F as a,T as u}from"./index-0G1yXDyH.js";import"./index-ClcD9ViR.js";import"./_commonjsHelpers-Cpj98o6Y.js";const V={title:"Componenten/ErrorSummary"},r={render:()=>e.jsxs("div",{children:[e.jsx(t,{errors:[{id:"e1",fieldId:"email",message:"Vul een geldig e-mailadres in."}]}),e.jsx(a,{id:"email",label:"E-mailadres",errorText:"Vul een geldig e-mailadres in.",children:e.jsx(u,{type:"email"})})]})},i={render:()=>e.jsxs("div",{children:[e.jsx(t,{errors:[{id:"e1",fieldId:"voornaam",message:"Vul uw voornaam in."},{id:"e2",fieldId:"email",message:"Vul een geldig e-mailadres in."},{id:"e3",fieldId:"postcode",message:"Vul een geldige postcode in."}]}),e.jsx(a,{id:"voornaam",label:"Voornaam",errorText:"Vul uw voornaam in."}),e.jsx(a,{id:"email",label:"E-mailadres",errorText:"Vul een geldig e-mailadres in.",children:e.jsx(u,{type:"email"})}),e.jsx(a,{id:"postcode",label:"Postcode",errorText:"Vul een geldige postcode in."})]})};var l,d,o;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => <div>
      <ErrorSummary errors={[{
      id: 'e1',
      fieldId: 'email',
      message: 'Vul een geldig e-mailadres in.'
    }]} />
      <FormField id="email" label="E-mailadres" errorText="Vul een geldig e-mailadres in.">
        <TextInput type="email" />
      </FormField>
    </div>
}`,...(o=(d=r.parameters)==null?void 0:d.docs)==null?void 0:o.source}}};var s,m,n;i.parameters={...i.parameters,docs:{...(s=i.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => <div>
      <ErrorSummary errors={[{
      id: 'e1',
      fieldId: 'voornaam',
      message: 'Vul uw voornaam in.'
    }, {
      id: 'e2',
      fieldId: 'email',
      message: 'Vul een geldig e-mailadres in.'
    }, {
      id: 'e3',
      fieldId: 'postcode',
      message: 'Vul een geldige postcode in.'
    }]} />
      <FormField id="voornaam" label="Voornaam" errorText="Vul uw voornaam in." />
      <FormField id="email" label="E-mailadres" errorText="Vul een geldig e-mailadres in.">
        <TextInput type="email" />
      </FormField>
      <FormField id="postcode" label="Postcode" errorText="Vul een geldige postcode in." />
    </div>
}`,...(n=(m=i.parameters)==null?void 0:m.docs)==null?void 0:n.source}}};const F=["Single","Multiple"];export{i as Multiple,r as Single,F as __namedExportsOrder,V as default};
