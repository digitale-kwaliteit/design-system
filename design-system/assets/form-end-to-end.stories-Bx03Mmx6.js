import{j as e}from"./jsx-runtime-BYYWji4R.js";import{r as g}from"./index-ClcD9ViR.js";import{E as p,F as a,T as b}from"./index-0G1yXDyH.js";import"./_commonjsHelpers-Cpj98o6Y.js";const E={title:"Componenten/Formulier (End-to-end)"},o={render:()=>{var i,s;const[t,d]=g.useState([]),u=r=>{r.preventDefault(),d([{id:"e1",fieldId:"voornaam",message:"Vul uw voornaam in."},{id:"e2",fieldId:"email",message:"Vul een geldig e-mailadres in."}])};return e.jsxs("form",{onSubmit:u,children:[e.jsx(p,{errors:t}),e.jsx(a,{id:"voornaam",label:"Voornaam",errorText:(i=t.find(r=>r.fieldId==="voornaam"))==null?void 0:i.message}),e.jsx(a,{id:"email",label:"E-mailadres",helpText:"We gebruiken dit alleen voor bevestiging.",errorText:(s=t.find(r=>r.fieldId==="email"))==null?void 0:s.message,children:e.jsx(b,{type:"email"})}),e.jsx(a,{id:"opmerking",label:"Toelichting",helpText:"Optioneel."}),e.jsx("button",{className:"gov-ds-button",type:"submit",children:"Verzenden"})]})}};var n,m,l;o.parameters={...o.parameters,docs:{...(n=o.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: () => {
    const [errors, setErrors] = useState<{
      id: string;
      fieldId: string;
      message: string;
    }[]>([]);
    const handleSubmit = (event: React.FormEvent) => {
      event.preventDefault();
      setErrors([{
        id: 'e1',
        fieldId: 'voornaam',
        message: 'Vul uw voornaam in.'
      }, {
        id: 'e2',
        fieldId: 'email',
        message: 'Vul een geldig e-mailadres in.'
      }]);
    };
    return <form onSubmit={handleSubmit}>
        <ErrorSummary errors={errors} />

        <FormField id="voornaam" label="Voornaam" errorText={errors.find(e => e.fieldId === 'voornaam')?.message} />

        <FormField id="email" label="E-mailadres" helpText="We gebruiken dit alleen voor bevestiging." errorText={errors.find(e => e.fieldId === 'email')?.message}>
          <TextInput type="email" />
        </FormField>

        <FormField id="opmerking" label="Toelichting" helpText="Optioneel." />

        <button className="gov-ds-button" type="submit">
          Verzenden
        </button>
      </form>;
  }
}`,...(l=(m=o.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};const F=["MetErrors"];export{o as MetErrors,F as __namedExportsOrder,E as default};
