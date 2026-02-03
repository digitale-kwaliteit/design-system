import React from 'react';

export type AlertProps = {
  children?: React.ReactNode;
};

export function Alert({ children }: AlertProps) {
  return <div data-gov-ds-component="alert">{children}</div>;
}
