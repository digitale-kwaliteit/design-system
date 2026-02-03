import type { Meta, StoryObj } from '@storybook/react';
import { ErrorSummary, FormField, TextInput } from '@gov-ds/react';

const meta: Meta = {
  title: 'Componenten/ErrorSummary',
};

export default meta;

type Story = StoryObj;

export const Single: Story = {
  render: () => (
    <div>
      <ErrorSummary
        errors={[{ id: 'e1', fieldId: 'email', message: 'Vul een geldig e-mailadres in.' }]}
      />
      <FormField id="email" label="E-mailadres" errorText="Vul een geldig e-mailadres in.">
        <TextInput type="email" />
      </FormField>
    </div>
  ),
};

export const Multiple: Story = {
  render: () => (
    <div>
      <ErrorSummary
        errors={[
          { id: 'e1', fieldId: 'voornaam', message: 'Vul uw voornaam in.' },
          { id: 'e2', fieldId: 'email', message: 'Vul een geldig e-mailadres in.' },
          { id: 'e3', fieldId: 'postcode', message: 'Vul een geldige postcode in.' },
        ]}
      />
      <FormField id="voornaam" label="Voornaam" errorText="Vul uw voornaam in." />
      <FormField id="email" label="E-mailadres" errorText="Vul een geldig e-mailadres in.">
        <TextInput type="email" />
      </FormField>
      <FormField id="postcode" label="Postcode" errorText="Vul een geldige postcode in." />
    </div>
  ),
};
