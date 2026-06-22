import { useId } from 'react';
import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';
import { cn } from '../../lib/cn';

const CONTROL =
  'w-full rounded-lg border border-line-strong bg-card px-[0.85rem] py-[0.7rem] text-base text-ink ' +
  'transition-[border-color,box-shadow] duration-150 placeholder:text-muted-soft ' +
  'focus:border-rust focus:shadow-[0_0_0_3px_rgba(154,87,66,0.12)] focus:outline-none ' +
  'disabled:cursor-not-allowed disabled:bg-paper-deep';

const control = (error?: string) => cn(CONTROL, error && 'border-rust');

interface FieldShellProps {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  htmlFor: string;
  children: ReactNode;
}

function FieldShell({ label, required, hint, error, htmlFor, children }: FieldShellProps) {
  return (
    <div className="flex flex-col gap-[0.4rem]">
      <label
        className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-taupe"
        htmlFor={htmlFor}
      >
        {label}
        {required && (
          <span className="ml-[0.15rem] text-rust" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <span className="text-[0.82rem] text-muted">{hint}</span>}
      {error && (
        <span className="text-[0.82rem] text-rust-deep" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

type FieldProps = { label: string; hint?: string; error?: string };

export function TextField({
  label,
  hint,
  error,
  required,
  id,
  ...props
}: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  return (
    <FieldShell label={label} required={required} hint={hint} error={error} htmlFor={fieldId}>
      <input id={fieldId} required={required} className={control(error)} {...props} />
    </FieldShell>
  );
}

export function TextAreaField({
  label,
  hint,
  error,
  required,
  id,
  ...props
}: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  return (
    <FieldShell label={label} required={required} hint={hint} error={error} htmlFor={fieldId}>
      <textarea
        id={fieldId}
        required={required}
        className={cn(control(error), 'min-h-[9rem] resize-y leading-[1.6]')}
        {...props}
      />
    </FieldShell>
  );
}

interface SelectFieldProps extends FieldProps, SelectHTMLAttributes<HTMLSelectElement> {
  options: { value: string; label: string }[];
  placeholder?: string;
}

export function SelectField({
  label,
  hint,
  error,
  required,
  options,
  placeholder,
  id,
  ...props
}: SelectFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  return (
    <FieldShell label={label} required={required} hint={hint} error={error} htmlFor={fieldId}>
      <select
        id={fieldId}
        required={required}
        className={cn(control(error), 'select-caret')}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}
