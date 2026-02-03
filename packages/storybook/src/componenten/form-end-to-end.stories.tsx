import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { ErrorSummary, FormField, TextInput } from '@gov-ds/react';

const meta: Meta = {
  title: 'Componenten/Formulier (End-to-end)',
};

export default meta;

type Story = StoryObj;

export const MetErrors: Story = {
  render: () => {
    const [errors, setErrors] = useState<
      { id: string; fieldId: string; message: string }[]
    >([]);

    const handleSubmit = (event: React.FormEvent) => {
      event.preventDefault();
      setErrors([
        { id: 'e1', fieldId: 'voornaam', message: 'Vul uw voornaam in.' },
        { id: 'e2', fieldId: 'email', message: 'Vul een geldig e-mailadres in.' },
      ]);
    };

    return (
      <form onSubmit={handleSubmit}>
        <ErrorSummary errors={errors} />

        <FormField
          id="voornaam"
          label="Voornaam"
          errorText={errors.find((e) => e.fieldId === 'voornaam')?.message}
        />

        <FormField
          id="email"
          label="E-mailadres"
          helpText="We gebruiken dit alleen voor bevestiging."
          errorText={errors.find((e) => e.fieldId === 'email')?.message}
        >
          <TextInput type="email" />
        </FormField>

        <FormField id="opmerking" label="Toelichting" helpText="Optioneel." />

        <button className="gov-ds-button" type="submit">
          Verzenden
        </button>
      </form>
    );
  },
};
