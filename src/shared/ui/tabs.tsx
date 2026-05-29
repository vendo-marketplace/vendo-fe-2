import { cn } from '@/utils';

interface Tab {
  value: string;
  label: string;
}

interface TabsProps {
  tabs: Tab[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
  ariaLabel?: string;
}

export const Tabs = ({ tabs, value, onChange, className, ariaLabel = 'Tabs' }: TabsProps) => {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn('bg-brand-50 mb-8 flex gap-4 rounded-lg p-1 sm:flex-row', className)}
    >
      {tabs.map((tab) => {
        const isActive = value === tab.value;
        return (
          <button
            key={tab.value}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.value)}
            className={cn(
              'font-mazzard focus:ring-brand-500 flex-1 cursor-pointer rounded-lg px-3 py-2 text-sm font-medium transition-colors focus:ring-2 focus:ring-offset-1 focus:outline-none sm:text-sm md:text-base',
              isActive
                ? 'bg-brand-600 text-white'
                : 'bg-transparent text-neutral-600 hover:text-neutral-700',
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};

Tabs.displayName = 'Tabs';
