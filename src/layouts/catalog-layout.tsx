import CatalogHeader from '@/features/catalog/components/header/catalog-header';
import type { ReactNode } from 'react';

export default function CatalogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="catalog-layout">
      <CatalogHeader />
      {children}
    </div>
  );
}
