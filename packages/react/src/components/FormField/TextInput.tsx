import React from 'react';

export type TextInputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function TextInput({ className, type = 'text', ...props }: TextInputProps) {
  const classes = ['gov-input', className].filter(Boolean).join(' ');
  return <input className={classes} type={type} {...props} />;
}
