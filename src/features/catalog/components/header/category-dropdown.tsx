'use client';

import Link from 'next/link';
import React, { useEffect, useRef } from 'react';

import { ChevronDownIcon, GridIcon } from '@/shared/ui/icons';
import { catalogCategories } from '@/data/catalog-data';

// ── Category icons map (inline SVG paths) ──────────────────────────────────
const categoryIcons: Record<string, React.ReactElement> = {
  electronics: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect
        x="2"
        y="3"
        width="20"
        height="14"
        rx="2"
      />
      <path d="M8 21h8M12 17v4" />
    </svg>
  ),
  appliances: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect
        x="3"
        y="2"
        width="18"
        height="20"
        rx="2"
      />
      <path d="M7 6h.01M7 10h10M7 14h10M7 18h10" />
    </svg>
  ),
  'home-garden': (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 9.5L12 3l9 6.5V21H3V9.5z" />
      <path d="M9 21V12h6v9" />
    </svg>
  ),
  clothes: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.34 2.23l.58 3.57a1 1 0 00.99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 002-2V10h2.15a1 1 0 00.99-.84l.58-3.57a2 2 0 00-1.34-2.23z" />
    </svg>
  ),
  tools: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
    </svg>
  ),
  sport: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
      />
      <path d="M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
    </svg>
  ),
  auto: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v9a2 2 0 01-2 2h-2M7 17a2 2 0 104 0 2 2 0 00-4 0zM15 17a2 2 0 104 0 2 2 0 00-4 0z" />
    </svg>
  ),
  kids: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle
        cx="12"
        cy="8"
        r="4"
      />
      <path d="M6 20v-2a6 6 0 0112 0v2" />
    </svg>
  ),
  beauty: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2C9 5 6 8 6 12a6 6 0 0012 0c0-4-3-7-6-10z" />
    </svg>
  ),
  'real-estate': (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2"
      />
      <path d="M3 9h18M9 21V9" />
    </svg>
  ),
  pets: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 3a3 3 0 100 6 3 3 0 000-6zM16 3a3 3 0 100 6 3 3 0 000-6zM3 16a3 3 0 106 0 3 3 0 00-6 0zM15 16a3 3 0 106 0 3 3 0 00-6 0zM12 11a4 4 0 00-4 4v1h8v-1a4 4 0 00-4-4z" />
    </svg>
  ),
  food: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3" />
    </svg>
  ),
  hobbies: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
      />
      <path d="M12 8v4l3 3" />
    </svg>
  ),
};

type CategoryDropdownProps = {
  isDropdownOpen: boolean;
  setIsDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onCategorySelect?: (categoryId: string) => void;
};

export default function CategoryDropdown({
  isDropdownOpen,
  setIsDropdownOpen,
  onCategorySelect,
}: CategoryDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isDropdownOpen, setIsDropdownOpen]);

  const handleCategoryClick = (categoryId: string) => {
    setIsDropdownOpen(false);
    onCategorySelect?.(categoryId);
  };

  const handleTriggerClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    setIsDropdownOpen((open) => !open);
  };

  return (
    <div
      className="catalog-header__category"
      ref={dropdownRef}
    >
      <button
        type="button"
        aria-expanded={isDropdownOpen}
        onClick={handleTriggerClick}
        className="catalog-header__category-trigger"
      >
        <GridIcon
          width={16}
          height={16}
        />
        <span className="catalog-header__category-label">Всі категорії</span>
        <ChevronDownIcon
          width={16}
          height={16}
        />
      </button>

      {isDropdownOpen && (
        <div className="catalog-header__category-menu">
          <ul className="category-dropdown__list">
            {catalogCategories.map((category) => (
              <li key={category.id}>
                <Link
                  href={category.href}
                  onClick={(event) => {
                    event.stopPropagation();
                    handleCategoryClick(category.id);
                  }}
                  className="category-dropdown__item"
                >
                  <span className="category-dropdown__icon">
                    {categoryIcons[category.icon] ?? categoryIcons['hobbies']}
                  </span>
                  <span className="category-dropdown__label">{category.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
