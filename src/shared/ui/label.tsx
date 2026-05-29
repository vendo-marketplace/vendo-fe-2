import { type LabelHTMLAttributes } from 'react';

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  htmlFor: string;
  children: React.ReactNode;
}

export const Label = ({ htmlFor, children, className, ...rest }: LabelProps) => {
  const labelClassName = [
    'font-mazzard mb-1 block text-sm font-semibold text-text-heading',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label
      htmlFor={htmlFor}
      className={labelClassName}
      {...rest}
    >
      {children}
    </label>
  );
};
