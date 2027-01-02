import type { ComponentProps, ReactNode } from 'react';
import type { FieldError } from 'react-hook-form';
import ErrorMessage from './ErrorMessage';

const FIELD =
  'w-full rounded-lg border border-gray px-6 placeholder:text-gray focus-visible:outline-2 focus-visible:outline-brand aria-invalid:border-warning';

interface FieldProps {
  label: string;
  error?: FieldError;
}

function Field({
  id,
  label,
  error,
  children,
}: FieldProps & { id?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      {children}
      <ErrorMessage message={error?.message} />
    </div>
  );
}

export function InputField({
  label,
  error,
  ...props
}: FieldProps & ComponentProps<'input'>) {
  return (
    <Field id={props.name} label={label} error={error}>
      <input
        id={props.name}
        placeholder={label}
        aria-invalid={!!error}
        className={`${FIELD} h-12`}
        {...props}
      />
    </Field>
  );
}

export function TextareaField({
  label,
  error,
  ...props
}: FieldProps & ComponentProps<'textarea'>) {
  return (
    <Field id={props.name} label={label} error={error}>
      <textarea
        id={props.name}
        placeholder={label}
        aria-invalid={!!error}
        className={`${FIELD} block h-25.5 py-4`}
        {...props}
      />
    </Field>
  );
}
