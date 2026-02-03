import type { Meta, StoryObj } from '@storybook/react';
import { FormField, TextInput } from '@gov-ds/react';

const meta: Meta = {
  title: 'Componenten/FormField',
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => <FormField id="naam" label="Uw naam" />, 
};

export const MetHelp: Story = {
  render: () => (
    <FormField
      id="email"
      label="E-mailadres"
      helpText="We gebruiken dit alleen om uw aanvraag te bevestigen."
    />
  ),
};

export const MetError: Story = {
  render: () => (
    <FormField
      id="postcode"
      label="Postcode"
      helpText="Bijvoorbeeld 1234 AB"
      errorText="Vul een geldige postcode in."
    />
  ),
};

export const Disabled: Story = {
  render: () => <FormField id="telefoon" label="Telefoonnummer" disabled />, 
};

export const ReadOnly: Story = {
  render: () => (
    <FormField id="bsn" label="BSN" readOnly>
      <TextInput defaultValue="123456789" readOnly />
    </FormField>
  ),
};
