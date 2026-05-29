/**
 * category-sidebar.tsx
 *
 * Left-hand navigation sidebar for the catalog page.
 * Renders the full list of top-level categories (Електроніка, Дім та сад, …)
 * as a vertical list of buttons, each with an inline SVG icon and a label.
 *
 * The currently active category is highlighted with a brand-blue background
 * and a right-pointing chevron; clicking any item calls `onSelect` so the
 * parent page can swap the visible subcategory panel.
 *
 * All category icons are defined inline as SVG JSX — no external icon
 * library is needed, keeping the bundle lean.
 */
// src/sections/catalog/electronics/category-sidebar.tsx
import type { FC, ReactElement } from 'react';
import type { CatalogCategory } from '@/types';

// ── Category icons map (inline SVG paths) ──────────────────────────────────
const categoryIcons: Record<string, ReactElement> = {
    electronics: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <path d="M8 21h8M12 17v4" />
        </svg>
    ),
    appliances: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="2" width="18" height="20" rx="2" />
            <path d="M7 6h.01M7 10h10M7 14h10M7 18h10" />
        </svg>
    ),
    'home-garden': (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9.5L12 3l9 6.5V21H3V9.5z" />
            <path d="M9 21V12h6v9" />
        </svg>
    ),
    clothes: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.34 2.23l.58 3.57a1 1 0 00.99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 002-2V10h2.15a1 1 0 00.99-.84l.58-3.57a2 2 0 00-1.34-2.23z" />
        </svg>
    ),
    tools: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
        </svg>
    ),
    sport: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
        </svg>
    ),
    auto: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v9a2 2 0 01-2 2h-2M7 17a2 2 0 104 0 2 2 0 00-4 0zM15 17a2 2 0 104 0 2 2 0 00-4 0z" />
        </svg>
    ),
    kids: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="4" />
            <path d="M6 20v-2a6 6 0 0112 0v2" />
        </svg>
    ),
    beauty: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2C9 5 6 8 6 12a6 6 0 0012 0c0-4-3-7-6-10z" />
        </svg>
    ),
    'real-estate': (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M3 9h18M9 21V9" />
        </svg>
    ),
    pets: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 3a3 3 0 100 6 3 3 0 000-6zM16 3a3 3 0 100 6 3 3 0 000-6zM3 16a3 3 0 106 0 3 3 0 00-6 0zM15 16a3 3 0 106 0 3 3 0 00-6 0zM12 11a4 4 0 00-4 4v1h8v-1a4 4 0 00-4-4z" />
        </svg>
    ),
    food: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.71819 3.03462L3.75622 3.12389C3.80854 3.24671 3.89995 3.34882 4.01626 3.41435C4.10706 3.4655 4.20951 3.49238 4.31372 3.49238H7.16368C7.28084 3.49238 7.39205 3.44076 7.46768 3.35128C7.489 3.32605 7.5071 3.29827 7.52156 3.26857L7.61473 3.07718C7.69682 2.90856 7.7157 2.7161 7.66795 2.53475L7.65914 2.50129C7.62436 2.36922 7.5502 2.25086 7.44652 2.16197C7.32462 2.05745 7.16935 2 7.00877 2H4.29688C4.14656 2 4.00121 2.05378 3.8871 2.15162C3.77636 2.24657 3.70203 2.37703 3.67681 2.52071L3.66611 2.58161C3.63928 2.73447 3.65737 2.89183 3.71819 3.03462Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            <path d="M6.99417 3.51855V5.01593C6.99417 5.08097 7.00215 5.14576 7.01792 5.20886C7.05289 5.34874 7.12522 5.47648 7.22717 5.57843L7.40587 5.75712L7.8433 6.14308L8.33218 6.58051C8.52044 6.78444 8.57302 7.07919 8.4669 7.33564L8.4054 7.48427C8.35706 7.60108 8.33218 7.72626 8.33218 7.85267V8.07289M8.40938 10.4401L8.33218 8.71615V8.07289M8.33218 8.07289H5.81055" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
    ),
    hobbies: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M4 6.00663V16.9993C4 16.9993 4 16.9994 4 16.9994C4.00034 16.9998 4.00085 17.0005 4.00159 17.0012C4.0036 17.0031 4.00595 17.0046 4.00808 17.0055C4.00905 17.0059 4.01004 17.0062 4.01116 17.0064C4.01222 17.0066 4.01399 17.0068 4.01676 17.0068C6.7674 16.9695 8.6204 17.159 11 17.7367V6.78499C8.67184 6.15026 6.92393 5.96006 4 6.00663ZM13 6.78499V17.7367C15.3796 17.159 17.2326 16.9695 19.9832 17.0068C19.986 17.0068 19.9878 17.0066 19.9888 17.0064C19.99 17.0062 19.9909 17.0059 19.9919 17.0055C19.994 17.0046 19.9964 17.0031 19.9984 17.0012C19.9992 17.0005 19.9997 16.9998 20 16.9994C20 16.9994 20 16.9993 20 16.9993V6.00663C17.0761 5.96006 15.3282 6.15026 13 6.78499ZM12 4.98818C9.22536 4.19164 7.24807 3.95395 3.95528 4.00709C2.86063 4.02476 2 4.92177 2 6.00037V16.9993C2 18.1325 2.93408 19.0216 4.04387 19.0066C7.06965 18.9656 8.87162 19.2072 11.7351 19.9939C11.9085 20.0416 12.0915 20.0416 12.2649 19.9939C15.1284 19.2072 16.9303 18.9656 19.9561 19.0066C21.0659 19.0216 22 18.1325 22 16.9993V6.00037C22 4.92177 21.1394 4.02476 20.0447 4.00709C16.7519 3.95395 14.7746 4.19164 12 4.98818Z" fill="currentColor"/>
        </svg>
    ),
};

interface CategorySidebarProps {
    categories: CatalogCategory[];
    activeId: string;
    onSelect: (id: string) => void;
}

const CategorySidebar: FC<CategorySidebarProps> = ({ categories, activeId, onSelect }) => {
    return (
        <nav className="catalog-sidebar">
            <ul className="catalog-sidebar__list">
                {categories.map((cat) => {
                    const isActive = cat.id === activeId;
                    return (
                        <li key={cat.id}>
                            <button
                                type="button"
                                onClick={() => onSelect(cat.id)}
                                className={`catalog-sidebar__item${isActive ? ' catalog-sidebar__item--active' : ''}`}
                            >
                                <span className="catalog-sidebar__icon">
                                    {categoryIcons[cat.icon] ?? categoryIcons['hobbies']}
                                </span>
                                <span className="catalog-sidebar__label">{cat.label}</span>
                                {isActive && (
                                    <svg className="catalog-sidebar__chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M9 18l6-6-6-6" />
                                    </svg>
                                )}
                            </button>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
};

export default CategorySidebar;
