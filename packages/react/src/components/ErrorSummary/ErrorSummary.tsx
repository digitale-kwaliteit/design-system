import React, { useEffect, useRef, useId } from 'react';

export type ErrorSummaryItem = {
  id: string;
  fieldId: string;
  message: string;
};

export type ErrorSummaryProps = {
  title?: string;
  errors: ErrorSummaryItem[];
  focusOnMount?: boolean;
};

export function ErrorSummary({
  title = 'Controleer de invoer',
  errors,
  focusOnMount = true,
}: ErrorSummaryProps) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (focusOnMount && errors.length > 0) {
      ref.current?.focus();
    }
  }, [focusOnMount, errors.length]);

  const handleClick = (fieldId: string) => {
    const target = document.getElementById(fieldId) as HTMLElement | null;
    if (target) {
      target.focus();
    }
  };

  if (errors.length === 0) {
    return null;
  }

  return (
    <div
      className="gov-error-summary"
      role="alert"
      aria-live="assertive"
      aria-labelledby={titleId}
      tabIndex={-1}
      ref={ref}
    >
      <h2 className="gov-error-summary__title" id={titleId}>
        {title}
      </h2>
      <ul className="gov-error-summary__list">
        {errors.map((error) => (
          <li key={error.id}>
            <a href={`#${error.fieldId}`} onClick={() => handleClick(error.fieldId)}>
              {error.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
