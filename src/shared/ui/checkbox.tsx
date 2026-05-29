import { forwardRef, type InputHTMLAttributes } from 'react';

import { CheckIcon } from './icons';

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>;

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, disabled, ...rest }, ref) => {
    const baseClasses =
      'h-4 w-4 rounded-lg border-2 transition-all duration-200 ease-in-out appearance-none';

    const getCheckboxClasses = () => {
      if (disabled) {
        return rest.checked
          ? 'bg-neutral-300 border-neutral-400 cursor-not-allowed'
          : 'bg-neutral-200 border-neutral-300 cursor-not-allowed';
      }

      return [
        'border-neutral-300 bg-white',
        'hover:border-brand-500 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:ring-opacity-50',
        'checked:bg-brand-600 checked:border-brand-600 checked:shadow-none',
        'checked:hover:bg-brand-700 checked:hover:border-brand-700',
        'checked:focus:bg-brand-700 checked:focus:border-brand-700',
        'cursor-pointer',
      ].join(' ');
    };

    const checkboxClassName = [baseClasses, getCheckboxClasses(), className]
      .filter(Boolean)
      .join(' ');

    return (
      <div className="relative inline-flex items-center">
        <input
          ref={ref}
          type="checkbox"
          className={checkboxClassName}
          disabled={disabled}
          {...rest}
        />
        {rest.checked && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <CheckIcon
              className={`h-3 w-3 ${disabled ? 'text-neutral-400' : 'text-white'}`}
            />
          </div>
        )}
      </div>
    );
  },
);

Checkbox.displayName = 'Checkbox';
