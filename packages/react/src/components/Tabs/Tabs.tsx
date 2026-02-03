import React from 'react';

export type TabsProps = {
  children?: React.ReactNode;
};

export function Tabs({ children }: TabsProps) {
  return <div data-gov-ds-component="tabs">{children}</div>;
}
