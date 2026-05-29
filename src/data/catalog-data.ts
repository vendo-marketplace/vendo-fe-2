/**
 * catalog-data.ts
 *
 * Central data source for the Vendo catalog.
 * Defines the full list of top-level categories shown in the left sidebar
 * (e.g. Електроніка, Побутова техніка, …) as well as the subcategory groups
 * that appear in the right-hand panel when a category is selected.
 *
 * Each `SubcategoryGroup` can be one of three display styles:
 *   - featured-with-sublinks  — image card with a bold title link and indented sub-links
 *   - featured-direct         — image card where every link is a titled row with an arrow
 *   - text-only               — plain text row with a chevron, no image
 *
 * Images are imported from `src/assets/images` so assets are bundled
 * by Vite and never rely on external URLs.
 */
// src/data/catalog-data.ts
import type { CatalogCategory, SubcategoryGroup } from '@/types';

const phonesImg = '/images/catalog/phones.svg';
const computersImg = '/images/catalog/computers.svg';
const tvAudioImg = '/images/catalog/tv-audio.svg';

// ---------------------------------------------------------------------------
// Electronics subcategory groups — matching Figma exactly
// ---------------------------------------------------------------------------
export const electronicsSubcategoryGroups: SubcategoryGroup[] = [
    // ── TOP ROW: 3 featured groups (with images) ────────────────────────────

    // Card 1: Phone has a top "Смартфони та телефони >" link row, then indented sub-links + "Див.все"
    {
        id: 'phones-gadgets',
        title: 'Телефони та гаджети',
        style: 'featured-with-sublinks',
        image: phonesImg,
        links: [
            { label: 'Смартфони та телефони', href: '/catalog/electronics/smartphones' },
            { label: 'Смартфони', href: '/catalog/electronics/smartphones-all' },
            { label: 'Кнопкові телефони', href: '/catalog/electronics/feature-phones' },
            { label: 'Захищені телефони (броньовані)', href: '/catalog/electronics/rugged-phones' },
            { label: 'Стаціонарні телефони', href: '/catalog/electronics/landline-phones' },
        ],
        showMoreHref: '/catalog/electronics/phones-gadgets',
    },

    // Card 2: Computers has direct links each with arrow (Ноутбуки >, Настільні ПК >, etc.)
    {
        id: 'computer-systems',
        title: "Комп'ютерні системи",
        style: 'featured-direct',
        image: computersImg,
        links: [
            { label: 'Ноутбуки', href: '/catalog/electronics/laptops' },
            { label: 'Настільні ПК', href: '/catalog/electronics/desktop-pcs' },
            { label: "Комплектуючі", href: '/catalog/electronics/components' },
            { label: 'Монітори', href: '/catalog/electronics/monitors' },
            { label: 'Периферія', href: '/catalog/electronics/peripherals' },
            { label: 'Мережеве обладнання', href: '/catalog/electronics/networking' },
            { label: 'Офісна техніка', href: '/catalog/electronics/office-equipment' },
        ],
    },

    // Card 3: TV/Audio same as computers — direct links with arrows
    {
        id: 'tv-audio-photo',
        title: 'ТВ, аудіо, фото',
        style: 'featured-direct',
        image: tvAudioImg,
        links: [
            { label: 'Телевізори', href: '/catalog/electronics/tvs' },
            { label: 'Аудіо', href: '/catalog/electronics/audio' },
            { label: 'Фото та відео', href: '/catalog/electronics/photo-video' },
        ],
    },

    // ── TEXT-ONLY ROWS BELOW ────────────────────────────────────────────────
    {
        id: 'tablets-books',
        title: 'Планшети та книги',
        style: 'text-only',
        image: '',
        links: [],
        showMoreHref: '/catalog/electronics/tablets',
    },
    {
        id: 'smart-watches',
        title: 'Смарт-годинники',
        style: 'text-only',
        image: '',
        links: [],
        showMoreHref: '/catalog/electronics/smart-watches',
    },
    {
        id: 'games-consoles',
        title: 'Ігри та консолі',
        style: 'text-only',
        image: '',
        links: [],
        showMoreHref: '/catalog/electronics/gaming',
    },
    {
        id: 'headphones',
        title: 'Навушники',
        style: 'text-only',
        image: '',
        links: [],
        showMoreHref: '/catalog/electronics/headphones',
    },
    {
        id: 'phone-accessories',
        title: 'Аксесуари для телефонів',
        style: 'text-only',
        image: '',
        links: [],
        showMoreHref: '/catalog/electronics/phone-accessories',
    },
    {
        id: 'headphone-accessories',
        title: 'Аксесуари для навушників',
        style: 'text-only',
        image: '',
        links: [],
        showMoreHref: '/catalog/electronics/headphone-accessories',
    },
];

// ---------------------------------------------------------------------------
// All top-level categories (left sidebar)
// ---------------------------------------------------------------------------
export const catalogCategories: CatalogCategory[] = [
    {
        id: 'electronics',
        label: 'Електроніка',
        icon: 'electronics',
        href: '/catalog',
        subcategoryGroups: electronicsSubcategoryGroups,
    },
    {
        id: 'appliances',
        label: 'Побутова техніка',
        icon: 'appliances',
        href: '/catalog/appliances',
    },
    {
        id: 'home-garden',
        label: 'Дім та сад',
        icon: 'home-garden',
        href: '/catalog/home-garden',
    },
    {
        id: 'clothes',
        label: 'Одяг, взуття та прикраси',
        icon: 'clothes',
        href: '/catalog/clothes',
    },
    {
        id: 'tools',
        label: 'Інструменти',
        icon: 'tools',
        href: '/catalog/tools',
    },
    {
        id: 'sport',
        label: "Спорт та здоров'я",
        icon: 'sport',
        href: '/catalog/sport',
    },
    {
        id: 'auto',
        label: 'Автотовари',
        icon: 'auto',
        href: '/catalog/auto',
    },
    {
        id: 'kids',
        label: 'Дитячі товари',
        icon: 'kids',
        href: '/catalog/kids',
    },
    {
        id: 'beauty',
        label: 'Краса та догляд',
        icon: 'beauty',
        href: '/catalog/beauty',
    },
    {
        id: 'real-estate',
        label: 'Продаж/оренда нерухомості',
        icon: 'real-estate',
        href: '/catalog/real-estate',
    },
    {
        id: 'pets',
        label: 'Зоотовари',
        icon: 'pets',
        href: '/catalog/pets',
    },
    {
        id: 'food',
        label: 'Напої та продукти',
        icon: 'food',
        href: '/catalog/food',
    },
    {
        id: 'hobbies',
        label: 'Хобі та розваги',
        icon: 'hobbies',
        href: '/catalog/hobbies',
    },
];

export function getSubcategoryGroupsForCategory(categoryId: string): SubcategoryGroup[] {
    const category = catalogCategories.find((item) => item.id === categoryId);
    return category?.subcategoryGroups ?? [];
}
