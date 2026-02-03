import React from 'react';

export type HelpTextProps = React.HTMLAttributes<HTMLParagraphElement>;

export function HelpText({ className, ...props }: HelpTextProps) {
  const classes = ['gov-helptext', className].filter(Boolean).join(' ');
  return <p className={classes} {...props} />;
}
