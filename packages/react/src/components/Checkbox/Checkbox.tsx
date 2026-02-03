import React from 'react';

export type CheckboxProps = {
  children?: React.ReactNode;
};

export function Checkbox({ children }: CheckboxProps) {
  return <div data-gov-ds-component="checkbox">{children}</div>;
}
