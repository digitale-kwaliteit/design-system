import{j as e}from"./jsx-runtime-BYYWji4R.js";import{F as r,T as a}from"./index-0G1yXDyH.js";import"./index-ClcD9ViR.js";import"./_commonjsHelpers-Cpj98o6Y.js";const B={title:"Componenten/TextInput"},o={render:()=>e.jsx(r,{id:"naam",label:"Uw naam",children:e.jsx(a,{})})},t={render:()=>e.jsx(r,{id:"email",label:"E-mailadres",helpText:"We gebruiken dit alleen voor bevestiging.",children:e.jsx(a,{type:"email"})})},l={render:()=>e.jsx(r,{id:"postcode",label:"Postcode",helpText:"Bijvoorbeeld 1234 AB",errorText:"Vul een geldige postcode in.",children:e.jsx(a,{})})},n={render:()=>e.jsx(r,{id:"telefoon",label:"Telefoonnummer",disabled:!0,children:e.jsx(a,{type:"tel"})})},s={render:()=>e.jsx(r,{id:"bsn",label:"BSN",readOnly:!0,children:e.jsx(a,{defaultValue:"123456789",readOnly:!0})})};var d,i,m;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => <FormField id="naam" label="Uw naam">
      <TextInput />
    </FormField>
}`,...(m=(i=o.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var p,c,u;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => <FormField id="email" label="E-mailadres" helpText="We gebruiken dit alleen voor bevestiging.">
      <TextInput type="email" />
    </FormField>
}`,...(u=(c=t.parameters)==null?void 0:c.docs)==null?void 0:u.source}}};var x,F,b;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => <FormField id="postcode" label="Postcode" helpText="Bijvoorbeeld 1234 AB" errorText="Vul een geldige postcode in.">
      <TextInput />
    </FormField>
}`,...(b=(F=l.parameters)==null?void 0:F.docs)==null?void 0:b.source}}};var T,g,j;n.parameters={...n.parameters,docs:{...(T=n.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => <FormField id="telefoon" label="Telefoonnummer" disabled>
      <TextInput type="tel" />
    </FormField>
}`,...(j=(g=n.parameters)==null?void 0:g.docs)==null?void 0:j.source}}};var f,y,h;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <FormField id="bsn" label="BSN" readOnly>
      <TextInput defaultValue="123456789" readOnly />
    </FormField>
}`,...(h=(y=s.parameters)==null?void 0:y.docs)==null?void 0:h.source}}};const E=["Default","MetHelp","MetError","Disabled","ReadOnly"];export{o as Default,n as Disabled,l as MetError,t as MetHelp,s as ReadOnly,E as __namedExportsOrder,B as default};
