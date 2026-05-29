'use client';

import { useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';

import { catalogCategories, getSubcategoryGroupsForCategory } from '@/data/catalog-data';
import { DEFAULT_CATALOG_CATEGORY, paths } from '@/paths';
import {
  CategorySidebar,
  SubcategoryPanel,
} from '@/features/catalog/components/electronics';
import '@/features/catalog/styles/catalog.css';

export function CatalogPage() {
  const params = useParams();
  const router = useRouter();
  const routeCategoryId =
    typeof params?.categoryId === 'string' ? params.categoryId : DEFAULT_CATALOG_CATEGORY;

  const activeCategory = useMemo(
    () => catalogCategories.find((cat) => cat.id === routeCategoryId) ?? catalogCategories[0],
    [routeCategoryId],
  );

  const groups = getSubcategoryGroupsForCategory(routeCategoryId);

  const handleSelect = (id: string) => {
    router.push(paths.catalog.category(id));
  };

  return (
    <div className="catalog-page">
      <CategorySidebar
        categories={catalogCategories}
        activeId={routeCategoryId}
        onSelect={handleSelect}
      />
      <SubcategoryPanel groups={groups} categoryLabel={activeCategory?.label ?? ''} />
    </div>
  );
}
