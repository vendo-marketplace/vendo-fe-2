import { useState } from 'react';

import { ErrorMessage } from 'formik';

import { EyeIcon, EyeOffIcon } from './icons';
import { Input } from './input';
import { Label } from './label';

interface PasswordInputProps {
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
  showError?: boolean;
}

export const PasswordInput = ({
  name,
  label,
  placeholder = 'Введіть пароль',
  required = true,
  className = '',
  showError = true,
}: PasswordInputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <div className="flex flex-col gap-2">
        <Label htmlFor={name}>
          {label} {required && <span className="text-red-500">*</span>}
        </Label>
        <div className="relative">
          <Input
            name={name}
            type={showPassword ? 'text' : 'password'}
            placeholder={placeholder}
            className="pr-10"
            icon="lock"
          />
          <button
            type="button"
            className="absolute inset-y-0 right-0 flex items-center pr-3"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Приховати пароль' : 'Показати пароль'}
          >
            {showPassword ? (
              <EyeIcon className="h-5 w-5 text-neutral-600 hover:text-neutral-700" />
            ) : (
              <EyeOffIcon className="h-5 w-5 text-neutral-600 hover:text-neutral-700" />
            )}
          </button>
        </div>
      </div>
      {showError && (
        <ErrorMessage
          name={name}
          component="p"
          className="text-xs text-red-600"
        />
      )}
    </div>
  );
};
