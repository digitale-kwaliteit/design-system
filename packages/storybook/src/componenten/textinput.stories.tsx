import type { Meta, StoryObj } from '@storybook/react';
import { FormField, TextInput } from '@gov-ds/react';

const meta: Meta = {
  title: 'Componenten/TextInput',
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <FormField id="naam" label="Uw naam">
      <TextInput />
    </FormField>
  ),
};

export const MetHelp: Story = {
  render: () => (
    <FormField id="email" label="E-mailadres" helpText="We gebruiken dit alleen voor bevestiging.">
      <TextInput type="email" />
    </FormField>
  ),
};

export const MetError: Story = {
  render: () => (
    <FormField
      id="postcode"
      label="Postcode"
      helpText="Bijvoorbeeld 1234 AB"
      errorText="Vul een geldige postcode in."
    >
      <TextInput />
    </FormField>
  ),
};

export const Disabled: Story = {
  render: () => (
    <FormField id="telefoon" label="Telefoonnummer" disabled>
      <TextInput type="tel" />
    </FormField>
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <FormField id="bsn" label="BSN" readOnly>
      <TextInput defaultValue="123456789" readOnly />
    </FormField>
  ),
};
