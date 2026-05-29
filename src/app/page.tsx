import CatalogHeader from '@/features/catalog/components/header/catalog-header';
import { CatalogPage } from '@/features/catalog/CatalogPage';
import '@/features/catalog/styles/catalog.css';

export default function HomePage() {
  return (
    <div className="catalog-layout">
      <CatalogHeader />
      <CatalogPage />
    </div>
  );
}
