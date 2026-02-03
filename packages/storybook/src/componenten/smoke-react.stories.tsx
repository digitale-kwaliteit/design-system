import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@gov-ds/react';

const meta: Meta = {
  title: 'Componenten/Smoke Demo (React)',
};

export default meta;

type Story = StoryObj;

export const Basis: Story = {
  render: () => <Button>Primair</Button>,
};
