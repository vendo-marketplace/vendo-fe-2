/**
 * subcategory-card.tsx
 *
 * Renders a single featured subcategory card in the right-hand panel.
 * A card consists of a clickable product image at the top, followed by
 * a list of navigable links whose layout depends on the group `style`:
 *
 *   featured-with-sublinks  — bold title link + indented sub-links list
 *                             + an optional "Див.все" (View all) link at the end.
 *   featured-direct         — each link is a full-width row with a trailing
 *                             chevron arrow (used for Computers, TV/Audio cards).
 *
 * Used by `SubcategoryPanel` which maps over the featured groups array.
 */
// src/sections/catalog/electronics/subcategory-card.tsx
'use client';

import type { FC } from 'react';
import Link from 'next/link';
import type { SubcategoryGroup } from '@/types';

interface SubcategoryCardProps {
    group: SubcategoryGroup;
}

const ChevronRight = ({ className = '' }: { className?: string }) => (
    <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M9 18l6-6-6-6" />
    </svg>
);

const SubcategoryCard: FC<SubcategoryCardProps> = ({ group }) => {
    const href = group.showMoreHref ?? group.links[0]?.href ?? '#';

    return (
        <div className="subcat-card">
            {/* Image */}
            <Link href={href} className="subcat-card__image-wrap">
                <img
                    src={group.image}
                    alt={group.title}
                    className="subcat-card__image"
                    loading="lazy"
                />
            </Link>

            {/* ── Style: featured-with-sublinks (Phones card) ───────────────── */}
            {group.style === 'featured-with-sublinks' && (
                <>
                    {/* First link = bold blue title + chevron */}
                    {group.links[0] && (
                        <div className="subcat-card__header">
                            <Link href={group.links[0].href} className="subcat-card__title">
                                {group.links[0].label}
                            </Link>
                            <ChevronRight className="subcat-card__arrow" />
                        </div>
                    )}
                    {/* Indented sub-links (skip first) */}
                    {group.links.length > 1 && (
                        <ul className="subcat-card__links">
                            {group.links.slice(1).map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="subcat-card__link">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            {group.showMoreHref && (
                                <li>
                                    <Link href={group.showMoreHref} className="subcat-card__link--more">
                                        Див.все
                                    </Link>
                                </li>
                            )}
                        </ul>
                    )}
                </>
            )}

            {/* ── Style: featured-direct (Computers/TV card) ────────────────── */}
            {group.style === 'featured-direct' && (
                <ul className="subcat-card__links subcat-card__links--direct">
                    {group.links.map((link) => (
                        <li key={link.href} className="subcat-card__direct-row">
                            <Link href={link.href} className="subcat-card__direct-link">
                                {link.label}
                            </Link>
                            <ChevronRight className="subcat-card__direct-arrow" />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default SubcategoryCard;
