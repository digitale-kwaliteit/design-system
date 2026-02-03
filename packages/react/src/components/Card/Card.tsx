import React from 'react';

export type CardProps = {
  children?: React.ReactNode;
};

export function Card({ children }: CardProps) {
  return <div data-gov-ds-component="card">{children}</div>;
}
