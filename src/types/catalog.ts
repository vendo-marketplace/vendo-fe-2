/**
 * catalog.ts  (types)
 *
 * TypeScript interfaces for the catalog feature.
 *
 * SubcategoryLink   — a single navigable link (label + href).
 * SubcategoryGroup  — a group of links rendered in the right-hand panel;
 *                     carries an optional image and a `style` discriminant
 *                     that controls how the group is visually presented.
 * CatalogCategory   — a top-level sidebar entry (icon, label, href) that
 *                     may contain an array of SubcategoryGroups.
 */
// src/types/catalog.ts

export interface SubcategoryLink {
    label: string;
    href: string;
}

export interface SubcategoryGroup {
    id: string;
    title: string;
    image: string;
    /** 'featured-with-sublinks' = image + bold title row + indented sub-links (e.g. Phones)
     *  'featured-direct'       = image + each link is a direct titled row with arrow (e.g. Computers, TV)
     *  'text-only'             = no image, just a title row with arrow
     */
    style: 'featured-with-sublinks' | 'featured-direct' | 'text-only';
    links: SubcategoryLink[];
    showMoreHref?: string;
}

export interface CatalogCategory {
    id: string;
    label: string;
    icon: string; // icon name or SVG string key
    href: string;
    subcategoryGroups?: SubcategoryGroup[];
}
