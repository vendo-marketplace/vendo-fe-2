import CatalogHeader from '@/features/catalog/components/header/catalog-header';
import '@/features/catalog/styles/catalog.css';
import type { ReactNode } from 'react';

export default function CatalogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="catalog-layout">
      <CatalogHeader />
      {children}
    </div>
  );
}
