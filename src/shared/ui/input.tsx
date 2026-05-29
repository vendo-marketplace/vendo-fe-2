import { forwardRef, type InputHTMLAttributes } from 'react';

import { useField } from 'formik';

import { LockIcon, MailIcon, UserIcon } from './icons';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'name'> {
  name: string;
  icon?: string;
  iconPosition?: 'start' | 'end';
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ name, className, icon, iconPosition = 'start', ...rest }, ref) => {
    const [field, meta] = useField<string>(name);
    const hasError = Boolean(meta.touched && meta.error);

    const inputClassName = [
      'font-mazzard block w-full rounded-lg border bg-white px-3 py-3 text-neutral-950 placeholder:text-neutral-400 outline-none transition',
      'border-neutral-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-500',
      hasError && 'border-red-400 focus:border-red-500 focus:ring-red-500',
      icon && iconPosition === 'start' && 'pl-10',
      icon && iconPosition === 'end' && 'pr-10',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const iconColor = hasError ? 'text-red-600' : 'text-neutral-600';

    if (icon) {
      return (
        <div className="relative">
          <div
            className={`pointer-events-none absolute inset-y-0 flex items-center ${iconPosition === 'start' ? 'left-0 pl-3' : 'right-0 pr-3'
              }`}
          >
            {icon === 'mail' && <MailIcon className={`h-5 w-5 ${iconColor}`} />}
            {icon === 'user' && <UserIcon className={`h-5 w-5 ${iconColor}`} />}
            {icon === 'lock' && <LockIcon className={`h-5 w-5 ${iconColor}`} />}
          </div>
          <input
            id={name}
            ref={ref}
            className={inputClassName}
            {...field}
            {...rest}
          />
        </div>
      );
    }

    return (
      <input
        id={name}
        ref={ref}
        className={inputClassName}
        {...field}
        {...rest}
      />
    );
  },
);

Input.displayName = 'Input';
