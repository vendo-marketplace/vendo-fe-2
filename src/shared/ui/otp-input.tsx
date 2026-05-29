import { useEffect, useRef } from 'react';

import { cn } from '@/utils';
import { useField, useFormikContext } from 'formik';

interface OtpInputProps {
  name: string;
  length?: number;
  className?: string;
  inputClassName?: string;
  errorClassName?: string;
  onComplete?: (value: string) => void;
}

export const OtpInput = ({
  name,
  length = 4,
  className,
  inputClassName,
  errorClassName,
  onComplete,
}: OtpInputProps) => {
  const [field, meta] = useField<string>(name);
  const { setFieldValue } = useFormikContext();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const codeArray = (field.value || '').split('').concat(Array(length).fill('')).slice(0, length);
  const hasError = Boolean(meta.touched && meta.error);

  useEffect(() => {
    // Focus first input on mount
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  useEffect(() => {
    // Call onComplete when all inputs are filled
    if (field.value.length === length && onComplete) {
      onComplete(field.value);
    }
  }, [field.value, length, onComplete]);

  const handleCodeChange = (index: number, value: string) => {
    // Only allow digits
    if (!/^\d*$/.test(value)) return;
    // Only allow single digit
    if (value.length > 1) return;

    const newCodeArray = [...codeArray];
    newCodeArray[index] = value;
    const newCode = newCodeArray.join('');

    setFieldValue(name, newCode, false);

    // Auto-focus to next input
    if (value && index < length - 1) {
      const nextInput = inputRefs.current[index + 1];
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Navigate to previous input on backspace
    if (e.key === 'Backspace' && !codeArray[index] && index > 0) {
      const prevInput = inputRefs.current[index - 1];
      prevInput?.focus();
    }
    // Handle paste
    if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
      e.preventDefault();
      navigator.clipboard.readText().then((text) => {
        const digits = text.replace(/\D/g, '').slice(0, length);
        if (digits.length > 0) {
          setFieldValue(name, digits, false);
          const nextEmptyIndex = Math.min(digits.length, length - 1);
          inputRefs.current[nextEmptyIndex]?.focus();
        }
      });
    }
  };

  const handleFocus = (index: number) => {
    // Select the value when focused for easy replacement
    const input = inputRefs.current[index];
    if (input) {
      input.select();
    }
  };

  return (
    <div className={className}>
      <div className="flex justify-center gap-2 md:gap-3">
        {codeArray.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            id={`${name}-${index}`}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleCodeChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onFocus={() => handleFocus(index)}
            className={cn(
              'font-mazzard block rounded-lg border bg-white text-center font-semibold text-neutral-900 transition outline-none',
              'focus:border-brand-500 focus:ring-brand-500 border-neutral-300 focus:ring-2',
              hasError && 'border-red-400 focus:border-red-500 focus:ring-red-500',
              'h-16 w-32 text-3xl',
              inputClassName,
            )}
            autoComplete="off"
            aria-label={`Digit ${index + 1} of ${length}`}
          />
        ))}
      </div>
      {hasError && (
        <p className={cn('mt-2 text-center text-xs text-red-600', errorClassName)}>{meta.error}</p>
      )}
    </div>
  );
};
