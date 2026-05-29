import { forwardRef, type SelectHTMLAttributes } from 'react';

import { cn } from '@/utils';

import { ChevronDownIcon } from './icons';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options?: Array<{ value: string; label: string }>;
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, options = [], placeholder, children, ...rest }, ref) => {
    return (
      <div className="relative">
        <select
          ref={ref}
          className={cn(
            'font-mazzard block w-full appearance-none rounded-lg border bg-white px-3 py-2 pr-8 text-neutral-950 transition outline-none',
            'focus:border-brand-500 focus:ring-brand-500 border-neutral-300 focus:ring-2',
            className,
          )}
          {...rest}
        >
          {placeholder && (
            <option
              value=""
              disabled
            >
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
          {children}
        </select>

        <div className="pointer-events-none absolute inset-y-0 right-1 flex items-center pr-2">
          <ChevronDownIcon className="h-4 w-4 text-neutral-400" />
        </div>
      </div>
    );
  },
);

Select.displayName = 'Select';
