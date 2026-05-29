import { permanentRedirect } from 'next/navigation';
import { CatalogPage } from '@/features/catalog/CatalogPage';
import { DEFAULT_CATALOG_CATEGORY, paths } from '@/paths';

type PageProps = {
  params: Promise<{ categoryId: string }>;
};

export default async function CatalogCategoryPage({ params }: PageProps) {
  const { categoryId } = await params;

  if (categoryId === DEFAULT_CATALOG_CATEGORY) {
    permanentRedirect(paths.catalog.root);
  }

  return <CatalogPage />;
}
