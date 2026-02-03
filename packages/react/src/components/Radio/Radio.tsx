import React from 'react';

export type RadioProps = {
  children?: React.ReactNode;
};

export function Radio({ children }: RadioProps) {
  return <div data-gov-ds-component="radio">{children}</div>;
}
