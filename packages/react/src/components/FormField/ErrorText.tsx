import React from 'react';

export type ErrorTextProps = React.HTMLAttributes<HTMLParagraphElement>;

export function ErrorText({ className, ...props }: ErrorTextProps) {
  const classes = ['gov-errortext', className].filter(Boolean).join(' ');
  return <p className={classes} {...props} />;
}
