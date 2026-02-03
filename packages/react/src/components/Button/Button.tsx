import React from 'react';

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: React.ReactNode;
};

export function Button({ className, type = 'button', children, ...props }: ButtonProps) {
  const classes = ['gov-ds-button', className].filter(Boolean).join(' ');
  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  );
}
