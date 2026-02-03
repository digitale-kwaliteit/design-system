import React from 'react';

export type TextfieldProps = {
  children?: React.ReactNode;
};

export function Textfield({ children }: TextfieldProps) {
  return <div data-gov-ds-component="textfield">{children}</div>;
}
