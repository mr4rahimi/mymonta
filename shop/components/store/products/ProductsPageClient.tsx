"use client";
import type React from "react";

import { useEffect, useMemo, useState } from "react";
import ProductCard, { ProductCardData } from "@/components/store/ProductCard";
import { SlidersHorizontal, X } from "lucide-react";

type SortKey = "newest" | "best" | "price_desc" | "popular";

type ProductEx = ProductCardData & {
  category: string;
  colors: string[];
  createdAt: string;
  sold: number;
};

const COLORS = [
  { key: "black", label: "مشکی", className: "bg-zinc-900" },
  { key: "white", label: "سفید", className: "bg-white border" },
  { key: "gold", label: "طلایی", className: "bg-amber-400" },
  { key: "chrome", label: "کروم", className: "bg-zinc-200" },
  { key: "matte", label: "مات", className: "bg-zinc-500" },
];

const CATEGORIES = ["شیر ظرفشویی", "شیر روشویی", "شیر حمام", "شیر توالت", "ست", "قطعات"];

function formatFa(n: number) {
  return n.toLocaleString("fa-IR");
}

function SectionTitle({ title }: { title: string }) {
  return <div className="text-sm font-extrabold text-zinc-900">{title}</div>;
}

type FilterPanelProps = {
  onlyInStock: boolean;
  setOnlyInStock: React.Dispatch<React.SetStateAction<boolean>>;

  selectedCategories: string[];
  setSelectedCategories: React.Dispatch<React.SetStateAction<string[]>>;

  selectedColors: string[];
  setSelectedColors: React.Dispatch<React.SetStateAction<string[]>>;

  minPrice: number;
  maxPrice: number;
  setMinPrice: React.Dispatch<React.SetStateAction<number>>;
  setMaxPrice: React.Dispatch<React.SetStateAction<number>>;

  bounds: { min: number; max: number };

  onReset: () => void;
};


function FilterPanel(props: FilterPanelProps) {
  const {
    onlyInStock,
    setOnlyInStock,
    selectedCategories,
    setSelectedCategories,
    selectedColors,
    setSelectedColors,
    minPrice,
    maxPrice,
    setMinPrice,
    setMaxPrice,
    bounds,
    onReset,
  } = props;

  return (
    <div className="space-y-6">
      {/* header */}
      <div className="flex items-center justify-between">
        <div className="text-base font-extrabold text-zinc-900">فیلترها</div>
        <button
          onClick={onReset}
          className="text-xs font-bold text-zinc-600 hover:text-black"
          type="button"
        >
          پاک کردن
        </button>
      </div>

      {/* stock */}
      <div className="space-y-3">
        <SectionTitle title="موجودی" />
        <label className="flex items-center gap-2 text-sm text-zinc-700">
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => setOnlyInStock(e.target.checked)}
            className="h-4 w-4"
          />
          فقط کالاهای موجود
        </label>
      </div>

      {/* categories */}
      <div className="space-y-3">
        <SectionTitle title="دسته‌بندی" />
        <div className="space-y-2">
          {CATEGORIES.map((c) => {
            const checked = selectedCategories.includes(c);
            return (
              <label key={c} className="flex items-center gap-2 text-sm text-zinc-700">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => {
                    setSelectedCategories((prev) =>
                      e.target.checked ? [...prev, c] : prev.filter((x) => x !== c)
                    );
                  }}
                  className="h-4 w-4"
                />
                {c}
              </label>
            );
          })}
        </div>
      </div>

      {/* colors */}
      <div className="space-y-3">
        <SectionTitle title="رنگ" />
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => {
            const active = selectedColors.includes(c.key);
            return (
              <button
                key={c.key}
                type="button"
                onClick={() => {
                  setSelectedColors((prev) =>
                    prev.includes(c.key) ? prev.filter((x) => x !== c.key) : [...prev, c.key]
                  );
                }}
                className={`
                  inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-extrabold
                  transition
                  ${active ? "bg-zinc-900 text-white border-zinc-900" : "bg-white text-zinc-900 hover:bg-zinc-50"}
                `}
              >
                <span className={`h-3.5 w-3.5 rounded-full ${c.className}`} />
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* price */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <SectionTitle title="محدوده قیمت" />
          <div className="text-xs font-bold text-zinc-600">
            {formatFa(minPrice)} تا {formatFa(maxPrice)}
          </div>
        </div>

        <div className="rounded-2xl border bg-zinc-50 p-3">
          <div className="space-y-3">
            <div>
              <div className="mb-1 text-xs font-bold text-zinc-600">حداقل</div>
              <input
                type="range"
                min={bounds.min}
                max={bounds.max}
                value={minPrice}
                onChange={(e) => setMinPrice(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <div className="mb-1 text-xs font-bold text-zinc-600">حداکثر</div>
              <input
                type="range"
                min={bounds.min}
                max={bounds.max}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full"
              />
            </div>

            {minPrice > maxPrice && (
              <div className="text-xs font-extrabold text-rose-600">
                حداقل نباید از حداکثر بیشتر باشد.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductsPageClient() {
  // sample data
  const allProducts: ProductEx[] = useMemo(() => {
    const base: ProductEx[] = [
      {
        id: "p1",
        title: "شیر ظرفشویی مونتاژی - طلایی مات",
        imageSrc: "/products/p1.jpg",
        href: "/store/products/p1",
        price: 2890000,
        compareAtPrice: 3590000,
        discountPercent: 20,
        rating: 4.6,
        stock: 12,
        category: "شیر ظرفشویی",
        colors: ["gold", "matte"],
        createdAt: "2026-01-01",
        sold: 240,
      },
      {
        id: "p2",
        title: "شیر روشویی مدرن - کروم براق",
        imageSrc: "/products/p2.jpg",
        href: "/store/products/p2",
        price: 1990000,
        compareAtPrice: 2490000,
        discountPercent: 20,
        rating: 4.2,
        stock: 4,
        category: "شیر روشویی",
        colors: ["chrome"],
        createdAt: "2025-12-28",
        sold: 310,
      },
      {
        id: "p3",
        title: "ست شیرآلات ۴ تایی یکپارچه",
        imageSrc: "/products/p3.jpg",
        href: "/store/products/p3",
        price: 8990000,
        compareAtPrice: 10990000,
        discountPercent: 18,
        rating: 4.8,
        stock: 2,
        category: "ست",
        colors: ["gold", "chrome"],
        createdAt: "2025-12-25",
        sold: 520,
      },
      {
        id: "p4",
        title: "شیر حمام مدل مدرن - مشکی مات",
        imageSrc: "/products/p4.jpg",
        href: "/store/products/p4",
        price: 3190000,
        compareAtPrice: 3990000,
        discountPercent: 20,
        rating: 4.4,
        stock: 0,
        category: "شیر حمام",
        colors: ["black", "matte"],
        createdAt: "2025-12-30",
        sold: 410,
      },
      {
        id: "p5",
        title: "شیر توالت مدل مینیمال - سفید",
        imageSrc: "/products/p5.jpg",
        href: "/store/products/p5",
        price: 1790000,
        compareAtPrice: 2190000,
        discountPercent: 18,
        rating: 4.1,
        stock: 9,
        category: "شیر توالت",
        colors: ["white"],
        createdAt: "2025-12-20",
        sold: 180,
      },
    ];

    const more = Array.from({ length: 18 }).map((_, i) => {
      const idx = i + 6;
      const cat = CATEGORIES[i % CATEGORIES.length];
      const price = 1400000 + i * 185000;
      const compare = price + 420000;
      const rating = Math.min(5, Number((3.8 + (i % 12) * 0.1).toFixed(1)));
      const stock = i % 7 === 0 ? 0 : 3 + (i % 17);
      const createdAt = `2025-12-${String(10 + (i % 20)).padStart(2, "0")}`;
      const sold = 80 + (i * 37) % 600;
      const colors = ["chrome", "black", "white", "gold", "matte"].slice(0, (i % 3) + 1);

      return {
        id: `p${idx}`,
        title: `${cat} مدل ${idx} - طراحی جدید`,
        imageSrc: "/products/p2.jpg",
        href: `/store/products/p${idx}`,
        price,
        compareAtPrice: compare,
        discountPercent: 15 + (i % 20),
        rating,
        stock,
        category: cat,
        colors,
        createdAt,
        sold,
      } as ProductEx;
    });

    return [...base, ...more];
  }, []);

  const [sort, setSort] = useState<SortKey>("newest");

  const [onlyInStock, setOnlyInStock] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);

  const bounds = useMemo(() => {
    const prices = allProducts.map((p) => p.price);
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, [allProducts]);

  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(0);

  // init bounds once
  useEffect(() => {
    setMinPrice(bounds.min);
    setMaxPrice(bounds.max);
  }, [bounds.min, bounds.max]);

  const [filtersOpen, setFiltersOpen] = useState(false);

  const filteredAndSorted = useMemo(() => {
    let items = [...allProducts];

    items = items.filter((p) => p.price >= minPrice && p.price <= maxPrice);
    if (onlyInStock) items = items.filter((p) => p.stock > 0);
    if (selectedCategories.length) items = items.filter((p) => selectedCategories.includes(p.category));
    if (selectedColors.length) items = items.filter((p) => p.colors.some((c) => selectedColors.includes(c)));

    items.sort((a, b) => {
      switch (sort) {
        case "newest":
          return b.createdAt.localeCompare(a.createdAt);
        case "best":
          return b.sold - a.sold;
        case "price_desc":
          return b.price - a.price;
        case "popular":
          return b.rating - a.rating;
      }
    });

    return items;
  }, [allProducts, minPrice, maxPrice, onlyInStock, selectedCategories, selectedColors, sort]);

  const resetFilters = () => {
    setOnlyInStock(false);
    setSelectedCategories([]);
    setSelectedColors([]);
    setMinPrice(bounds.min);
    setMaxPrice(bounds.max);
  };

  return (
    <div className="container mx-auto max-w-[1400px] py-6 md:py-8">
      {/* Top header */}
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl md:text-2xl font-extrabold text-zinc-900">محصولات</h1>

        <button
          className="md:hidden inline-flex items-center gap-2 rounded-2xl border bg-white px-3 py-2 text-sm font-extrabold shadow-sm hover:shadow transition"
          onClick={() => setFiltersOpen(true)}
          type="button"
        >
          <SlidersHorizontal size={18} />
          فیلترها
        </button>
      </div>

      {/* Sort bar */}
      <div className="mt-4 rounded-2xl border bg-white p-3 shadow-sm flex items-center justify-between gap-3">
        <div className="text-sm font-extrabold text-zinc-900">
          {filteredAndSorted.length.toLocaleString("fa-IR")} کالا
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden md:inline text-xs font-extrabold text-zinc-600">مرتب‌سازی:</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-xl border bg-white px-3 py-2 text-sm font-extrabold outline-none"
          >
            <option value="newest">جدیدترین</option>
            <option value="best">پرفروش‌ترین</option>
            <option value="price_desc">گران‌ترین</option>
            <option value="popular">محبوب‌ترین</option>
          </select>
        </div>
      </div>

      {/* Professional layout: flex */}
      <div className="mt-6 flex flex-col md:flex-row gap-6">
        {/* Sidebar desktop */}
        <aside className="hidden md:block w-[320px] shrink-0 md:order-1">

          <div className="sticky top-24 rounded-3xl border bg-white shadow-sm p-5">
            <FilterPanel
              onlyInStock={onlyInStock}
              setOnlyInStock={setOnlyInStock}
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
              selectedColors={selectedColors}
              setSelectedColors={setSelectedColors}
              minPrice={minPrice}
              maxPrice={maxPrice}
              setMinPrice={setMinPrice}
              setMaxPrice={setMaxPrice}
              bounds={bounds}
              onReset={resetFilters}
            />
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 md:order-2">
          {minPrice > maxPrice ? (
            <div className="rounded-2xl border bg-white p-6 text-sm font-bold text-zinc-700">
              لطفاً محدوده قیمت را اصلاح کنید.
            </div>
          ) : filteredAndSorted.length === 0 ? (
            <div className="rounded-2xl border bg-white p-6 text-sm font-bold text-zinc-700">
              محصولی با این فیلترها پیدا نشد.
            </div>
          ) : (
               <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 items-stretch">


              {filteredAndSorted.map((p) => (
                <div key={p.id} className="h-full">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Mobile filter drawer (clean) */}
      {filtersOpen && (
  <div className="fixed inset-0 z-70 md:hidden">
    {/* backdrop */}
    <div
      className="absolute inset-0 bg-black/45"
      onClick={() => setFiltersOpen(false)}
    />

    {/* bottom sheet */}
    <div className="absolute inset-x-0 bottom-0 max-h-[85vh] rounded-t-3xl bg-white shadow-2xl">
      {/* header */}
      <div className="flex items-center justify-between border-b px-4 py-4">
        <div className="text-base font-extrabold text-zinc-900">فیلترها</div>
        <button
          type="button"
          className="rounded-xl border p-2"
          onClick={() => setFiltersOpen(false)}
          aria-label="بستن"
        >
          <X size={18} />
        </button>
      </div>

      {/* body */}
      <div className="max-h-[calc(85vh-140px)] overflow-y-auto p-4">
        <FilterPanel
          onlyInStock={onlyInStock}
          setOnlyInStock={setOnlyInStock}
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          selectedColors={selectedColors}
          setSelectedColors={setSelectedColors}
          minPrice={minPrice}
          maxPrice={maxPrice}
          setMinPrice={setMinPrice}
          setMaxPrice={setMaxPrice}
          bounds={bounds}
          onReset={resetFilters}
        />
      </div>

      {/* footer */}
      <div className="border-t p-4 bg-white">
        <button
          type="button"
          onClick={() => setFiltersOpen(false)}
          className="w-full rounded-2xl bg-zinc-900 py-3 text-sm font-extrabold text-white"
        >
          اعمال فیلترها
        </button>
      </div>
    </div>
  </div>
)}

    </div>
  );
}
