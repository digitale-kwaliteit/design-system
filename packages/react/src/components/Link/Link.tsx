import React from 'react';

export type LinkProps = {
  children?: React.ReactNode;
};

export function Link({ children }: LinkProps) {
  return <div data-gov-ds-component="link">{children}</div>;
}
