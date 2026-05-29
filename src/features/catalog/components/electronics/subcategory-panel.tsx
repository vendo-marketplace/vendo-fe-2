/**
 * subcategory-panel.tsx
 *
 * Right-hand content panel for the catalog page.
 * Receives the list of `SubcategoryGroup` objects for the currently selected
 * category and renders them in two sections:
 *
 *   1. Featured grid  — 3-column grid of image cards (groups whose style is
 *                        NOT ‘text-only’); each card is rendered by `SubcategoryCard`.
 *   2. Text-only rows — simple link + chevron rows for groups with style ‘text-only’,
 *                        displayed below the featured grid.
 *
 * Shows a friendly Ukrainian placeholder when no groups are available.
 */
// src/sections/catalog/electronics/subcategory-panel.tsx
'use client';

import type { FC } from 'react';
import Link from 'next/link';

import type { SubcategoryGroup } from '@/types';
import SubcategoryCard from './subcategory-card';

interface SubcategoryPanelProps {
  groups: SubcategoryGroup[];
  categoryLabel: string;
}

const ChevronRight = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="subcat-row__arrow"
  >
    <path d="M9 18l6-6-6-6" />
  </svg>
);

const SubcategoryPanel: FC<SubcategoryPanelProps> = ({ groups }) => {
  if (!groups || groups.length === 0) {
    return (
      <div className="subcat-panel subcat-panel--empty">
        <p>Підкатегорії незабаром з&apos;являться</p>
      </div>
    );
  }

  const featuredGroups = groups.filter((g) => g.style !== 'text-only');
  const textOnlyGroups = groups.filter((g) => g.style === 'text-only');

  const firstFeatured = featuredGroups[0];
  const restFeatured = featuredGroups.slice(1);

  return (
    <div className="subcat-panel page-fade-in">
      {featuredGroups.length > 0 && (
        <div className="subcat-panel__featured">
          {firstFeatured && (
            <div className="subcat-card subcat-panel__first-block">
              <SubcategoryCard group={firstFeatured} />

              {textOnlyGroups.length > 0 && (
                <div className="subcat-panel__text-rows">
                  {textOnlyGroups.map((group) => (
                    <div key={group.id} className="subcat-row">
                      <Link
                        href={group.showMoreHref ?? '#'}
                        className="subcat-row__link"
                      >
                        {group.title}
                      </Link>
                      <ChevronRight />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Остальные карточки */}
          {restFeatured.map((group) => (
            <SubcategoryCard key={group.id} group={group} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SubcategoryPanel;
