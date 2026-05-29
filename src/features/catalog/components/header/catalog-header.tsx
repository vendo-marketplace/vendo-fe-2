'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { Button, Logo } from '@/shared/ui';
import { paths } from '@/paths';
import { ChatBubbleIcon, CircleUserIcon, HeartIcon } from '@/shared/ui/icons';

import SearchBar from './catalog-search-bar';
import CategoryDropdown from './category-dropdown';

export default function CatalogHeader() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const router = useRouter();

  const handleCategorySelect = (categoryId: string) => {
    router.push(paths.catalog.category(categoryId));
  };

  return (
    <header className="catalog-header">
      <div className="catalog-header__row">
        <div className="catalog-header__logo">
          <Logo />
        </div>
        <div className="catalog-header__controls">
          <CategoryDropdown
            isDropdownOpen={isDropdownOpen}
            setIsDropdownOpen={setIsDropdownOpen}
            onCategorySelect={handleCategorySelect}
          />
          <SearchBar
            searchValue={searchValue}
            setSearchValue={setSearchValue}
          />
        </div>
      </div>
      <div className="catalog-header__actions">
        <button
          type="button"
          className="catalog-header__icon-btn"
          aria-label="Обране"
        >
          <HeartIcon
            width={22}
            height={22}
          />
        </button>
        <button
          type="button"
          className="catalog-header__icon-btn"
          aria-label="Повідомлення"
        >
          <ChatBubbleIcon
            width={22}
            height={22}
          />
        </button>
        <button
          type="button"
          className="catalog-header__icon-btn"
          aria-label="Профіль"
        >
          <CircleUserIcon
            width={22}
            height={22}
          />
        </button>
        <Button
          className="catalog-header__cta"
          aria-label="Додати оголошення"
        >
          <span className="catalog-header__cta-icon">+</span>
          <span className="catalog-header__cta-text">Додати оголошення</span>
        </Button>
      </div>
    </header>
  );
}
