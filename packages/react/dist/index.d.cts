import * as react_jsx_runtime from 'react/jsx-runtime';
import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    children?: React.ReactNode;
};
declare function Button({ className, type, children, ...props }: ButtonProps): react_jsx_runtime.JSX.Element;

type LinkProps = {
    children?: React.ReactNode;
};
declare function Link({ children }: LinkProps): react_jsx_runtime.JSX.Element;

type TextfieldProps = {
    children?: React.ReactNode;
};
declare function Textfield({ children }: TextfieldProps): react_jsx_runtime.JSX.Element;

type CheckboxProps = {
    children?: React.ReactNode;
};
declare function Checkbox({ children }: CheckboxProps): react_jsx_runtime.JSX.Element;

type RadioProps = {
    children?: React.ReactNode;
};
declare function Radio({ children }: RadioProps): react_jsx_runtime.JSX.Element;

type SelectProps = {
    children?: React.ReactNode;
};
declare function Select({ children }: SelectProps): react_jsx_runtime.JSX.Element;

type AlertProps = {
    children?: React.ReactNode;
};
declare function Alert({ children }: AlertProps): react_jsx_runtime.JSX.Element;

type CardProps = {
    children?: React.ReactNode;
};
declare function Card({ children }: CardProps): react_jsx_runtime.JSX.Element;

type TabsProps = {
    children?: React.ReactNode;
};
declare function Tabs({ children }: TabsProps): react_jsx_runtime.JSX.Element;

type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement> & {
    requiredIndicator?: boolean;
};
declare function Label({ children, requiredIndicator, className, ...props }: LabelProps): react_jsx_runtime.JSX.Element;

type HelpTextProps = React.HTMLAttributes<HTMLParagraphElement>;
declare function HelpText({ className, ...props }: HelpTextProps): react_jsx_runtime.JSX.Element;

type ErrorTextProps = React.HTMLAttributes<HTMLParagraphElement>;
declare function ErrorText({ className, ...props }: ErrorTextProps): react_jsx_runtime.JSX.Element;

type TextInputProps = React.InputHTMLAttributes<HTMLInputElement>;
declare function TextInput({ className, type, ...props }: TextInputProps): react_jsx_runtime.JSX.Element;

type FormFieldProps = {
    id: string;
    label: React.ReactNode;
    helpText?: React.ReactNode;
    errorText?: React.ReactNode;
    required?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    children?: React.ReactElement;
};
declare function FormField({ id, label, helpText, errorText, required, disabled, readOnly, children, }: FormFieldProps): react_jsx_runtime.JSX.Element;

type ErrorSummaryItem = {
    id: string;
    fieldId: string;
    message: string;
};
type ErrorSummaryProps = {
    title?: string;
    errors: ErrorSummaryItem[];
    focusOnMount?: boolean;
};
declare function ErrorSummary({ title, errors, focusOnMount, }: ErrorSummaryProps): react_jsx_runtime.JSX.Element | null;

export { Alert, Button, Card, Checkbox, ErrorSummary, type ErrorSummaryItem, type ErrorSummaryProps, ErrorText, type ErrorTextProps, FormField, type FormFieldProps, HelpText, type HelpTextProps, Label, type LabelProps, Link, Radio, Select, Tabs, TextInput, type TextInputProps, Textfield };
