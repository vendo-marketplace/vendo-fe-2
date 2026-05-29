'use client';

import { Button } from '@/shared/ui';
import { CameraIcon } from '@/shared/ui/icons';

type SearchBarProps = {
  searchValue: string;
  setSearchValue: (value: string) => void;
};

export default function SearchBar({ searchValue, setSearchValue }: SearchBarProps) {
  return (
    <div className="catalog-header__search">
      <div className="search-bar__input-wrapper">
        <input
          type="text"
          name='search'
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Пошук товарів"
          className="catalog-header__search-input"
        />
        <button type='button' className="search-bar__camera">
          <CameraIcon width={16} height={16} />
        </button>
      </div>
      <Button className="catalog-header__search-btn">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm-8 6a8 8 0 1 1 16 0 8 8 0 0 1-16 0Zm14.793 6.793a1 1 0 0 1 1.414 0l3.5 3.5a1 1 0 0 1-1.414 1.414l-3.5-3.5a1 1 0 0 1 0-1.414Z"
            fill="white" 
          />
        </svg>
      </Button>
    </div>
  );
}
