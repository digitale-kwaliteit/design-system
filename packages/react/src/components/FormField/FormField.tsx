import React from 'react';
import { Label } from './Label';
import { HelpText } from './HelpText';
import { ErrorText } from './ErrorText';
import { TextInput } from './TextInput';

export type FormFieldProps = {
  id: string;
  label: React.ReactNode;
  helpText?: React.ReactNode;
  errorText?: React.ReactNode;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  children?: React.ReactElement;
};

export function FormField({
  id,
  label,
  helpText,
  errorText,
  required,
  disabled,
  readOnly,
  children,
}: FormFieldProps) {
  const helpId = helpText ? `${id}-help` : undefined;
  const errorId = errorText ? `${id}-error` : undefined;
  const describedBy = [helpId, errorId].filter(Boolean).join(' ') || undefined;
  const hasError = Boolean(errorText);

  const validChild = React.isValidElement(children)
    ? (children as React.ReactElement<Record<string, unknown>>)
    : null;

  const inputElement = validChild
    ? React.cloneElement(validChild, {
        id: (validChild.props as Record<string, unknown>).id ?? id,
        'aria-describedby': describedBy,
        'aria-invalid': hasError || undefined,
        disabled: (validChild.props as Record<string, unknown>).disabled ?? disabled,
        readOnly: (validChild.props as Record<string, unknown>).readOnly ?? readOnly,
      })
    : children ?? (
        <TextInput
          id={id}
          aria-describedby={describedBy}
          aria-invalid={hasError || undefined}
          disabled={disabled}
          readOnly={readOnly}
        />
      );

  const wrapperClass = ['gov-form-field', hasError ? 'gov-form-field--error' : null]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClass}>
      <Label htmlFor={id} requiredIndicator={required}>
        {label}
      </Label>
      {helpText ? <HelpText id={helpId}>{helpText}</HelpText> : null}
      {inputElement}
      {errorText ? <ErrorText id={errorId}>{errorText}</ErrorText> : null}
    </div>
  );
}
