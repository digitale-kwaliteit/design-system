import React from 'react';

export type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement> & {
  requiredIndicator?: boolean;
};

export function Label({ children, requiredIndicator, className, ...props }: LabelProps) {
  const classes = ['gov-label', className].filter(Boolean).join(' ');
  return (
    <label className={classes} {...props}>
      {children}
      {requiredIndicator ? <span className="gov-label__required">*</span> : null}
    </label>
  );
}
