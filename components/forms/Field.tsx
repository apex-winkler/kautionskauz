import { forwardRef, useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import styles from './Field.module.css';

type CommonProps = {
  label: string;
  error?: string;
  hint?: string;
};

type FieldInputProps = CommonProps &
  InputHTMLAttributes<HTMLInputElement> & {
    as?: 'input';
    rows?: never;
  };

type FieldTextareaProps = CommonProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & {
    as: 'textarea';
    rows?: number;
  };

type FieldProps = FieldInputProps | FieldTextareaProps;

export const Field = forwardRef<HTMLInputElement | HTMLTextAreaElement, FieldProps>(
  function Field(props, ref) {
    const { label, error, hint, id, className, as = 'input', ...rest } = props;
    const autoId = useId();
    const inputId = id ?? autoId;
    const errorId = error ? `${inputId}-error` : undefined;
    const hintId = hint && !error ? `${inputId}-hint` : undefined;
    const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

    return (
      <div className={cn(styles.field, error && styles.errorState, className)}>
        <label htmlFor={inputId}>{label}</label>
        {as === 'textarea' ? (
          <textarea
            ref={ref as React.Ref<HTMLTextAreaElement>}
            id={inputId}
            rows={(rest as TextareaHTMLAttributes<HTMLTextAreaElement>).rows ?? 5}
            data-cursor="hover"
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={describedBy}
            {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            ref={ref as React.Ref<HTMLInputElement>}
            id={inputId}
            data-cursor="hover"
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={describedBy}
            {...(rest as InputHTMLAttributes<HTMLInputElement>)}
          />
        )}
        {hint && !error && (
          <span id={hintId} className={styles.hint}>
            {hint}
          </span>
        )}
        {error && (
          <span id={errorId} className={styles.errorText} role="alert">
            {error}
          </span>
        )}
      </div>
    );
  }
);
