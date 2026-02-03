import React from 'react';

export type SelectProps = {
  children?: React.ReactNode;
};

export function Select({ children }: SelectProps) {
  return <div data-gov-ds-component="select">{children}</div>;
}
