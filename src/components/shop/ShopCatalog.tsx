"use client";

import { ChevronDown, LayoutGrid, Rows3, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { PRODUCTS } from "@/data";
import { cn, formatItemCount } from "@/lib";
import type { Product, SortOption } from "@/types";
import { Button } from "@/components/ui";
import { ProductGrid } from "./ProductGrid";
import {
  CATEGORY_FILTER_OPTIONS,
  SORT_OPTIONS,
  type CategoryFilterValue,
} from "./shop-filters";
import { ShopFilterSidebar } from "./ShopFilterSidebar";
import { ShopMobileFilters } from "./ShopMobileFilters";

function parseCategoryParam(value: string | null): CategoryFilterValue {
  if (!value) return "All";
  const matched = CATEGORY_FILTER_OPTIONS.find(
    (option) => option.toLowerCase() === value.toLowerCase(),
  );
  return matched ?? "All";
}

function parseSortParam(value: string | null): SortOption {
  if (!value) return "featured";
  const matched = SORT_OPTIONS.find((option) => option.value === value);
  return matched ? matched.value : "featured";
}

function extractNumericId(id: string): number {
  const digits = id.replace(/\D+/g, "");
  return digits ? Number.parseInt(digits, 10) : 0;
}

function sortProducts(items: Product[], sortBy: SortOption): Product[] {
  const copy = [...items];
  switch (sortBy) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "newest":
      return copy.sort(
        (a, b) => extractNumericId(b.id) - extractNumericId(a.id),
      );
    case "featured":
    default:
      return copy.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
}

interface ShopCatalogContentProps {
  initialQuery: string;
  initialCategory: CategoryFilterValue;
  initialSort: SortOption;
  hasUrlParams: boolean;
}

function ShopCatalogContent({
  initialQuery,
  initialCategory,
  initialSort,
  hasUrlParams,
}: ShopCatalogContentProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilterValue>(initialCategory);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [columns, setColumns] = useState<2 | 3>(3);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Compute category counts respecting the active search query
  const categoryCounts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const searchMatched = normalizedQuery
      ? PRODUCTS.filter((product) =>
          product.name.toLowerCase().includes(normalizedQuery),
        )
      : PRODUCTS;

    const counts: Record<CategoryFilterValue, number> = {
      All: searchMatched.length,
      Clothing: 0,
      Accessories: 0,
      "Home & Living": 0,
    };

    for (const product of searchMatched) {
      counts[product.category] += 1;
    }

    return counts;
  }, [searchQuery]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch =
        normalizedQuery.length === 0 ||
        product.name.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });

    return sortProducts(filtered, sortBy);
  }, [searchQuery, selectedCategory, sortBy]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== "All" ||
    sortBy !== "featured";

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSortBy("featured");
    if (hasUrlParams) {
      router.replace("/shop", { scroll: false });
    }
  };

  return (
    <div className="space-y-8">
      {/* Mobile-first search & filter controls */}
      <ShopMobileFilters
        isOpen={mobileFiltersOpen}
        onOpen={() => setMobileFiltersOpen(true)}
        onClose={() => setMobileFiltersOpen(false)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categoryCounts={categoryCounts}
        sortBy={sortBy}
        onSortChange={setSortBy}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={handleClearFilters}
        resultCount={filteredProducts.length}
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Desktop Sidebar */}
        <ShopFilterSidebar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          categoryCounts={categoryCounts}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={handleClearFilters}
        />

        {/* Main Catalog Column */}
        <div className="space-y-6 lg:col-span-9">
          {/* Toolbar: Product Count, Active Chips, Sort & View Controls */}
          <div className="flex flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs text-secondary">
                Showing{" "}
                <span className="font-medium text-primary">
                  {formatItemCount(filteredProducts.length)}
                </span>{" "}
                of {PRODUCTS.length}
              </p>

              {/* Active Filter Chips */}
              {selectedCategory !== "All" && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory("All")}
                  className="inline-flex items-center gap-1.5 border border-border bg-surface px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-primary transition-colors hover:border-primary cursor-pointer"
                >
                  <span>{selectedCategory}</span>
                  <X className="h-3 w-3 text-secondary" strokeWidth={1.5} />
                </button>
              )}

              {searchQuery.trim().length > 0 && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="inline-flex items-center gap-1.5 border border-border bg-surface px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-primary transition-colors hover:border-primary cursor-pointer"
                >
                  <span>&ldquo;{searchQuery.trim()}&rdquo;</span>
                  <X className="h-3 w-3 text-secondary" strokeWidth={1.5} />
                </button>
              )}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-[11px] uppercase tracking-[0.14em] text-secondary underline underline-offset-4 transition-colors hover:text-primary cursor-pointer"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* Sort Select & Desktop Column Toggle */}
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <div className="relative flex items-center">
                <label
                  htmlFor="shop-sort-select"
                  className="mr-2.5 text-[11px] uppercase tracking-[0.14em] text-secondary"
                >
                  Sort
                </label>
                <div className="relative">
                  <select
                    id="shop-sort-select"
                    value={sortBy}
                    onChange={(event) =>
                      setSortBy(event.target.value as SortOption)
                    }
                    className="h-9 appearance-none border border-border bg-background pl-3 pr-8 text-xs text-primary transition-colors hover:border-primary focus:border-primary focus:outline-none cursor-pointer"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-secondary"
                    strokeWidth={1.5}
                  />
                </div>
              </div>

              <div
                className="hidden items-center border border-border lg:inline-flex"
                role="group"
                aria-label="Grid layout density"
              >
                <button
                  type="button"
                  onClick={() => setColumns(3)}
                  aria-label="Three column grid"
                  aria-pressed={columns === 3}
                  className={cn(
                    "inline-flex h-9 w-9 items-center justify-center transition-colors cursor-pointer",
                    columns === 3
                      ? "bg-primary text-background"
                      : "bg-background text-secondary hover:text-primary",
                  )}
                >
                  <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => setColumns(2)}
                  aria-label="Two column grid"
                  aria-pressed={columns === 2}
                  className={cn(
                    "inline-flex h-9 w-9 items-center justify-center border-l border-border transition-colors cursor-pointer",
                    columns === 2
                      ? "bg-primary text-background"
                      : "bg-background text-secondary hover:text-primary",
                  )}
                >
                  <Rows3 className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>

          {/* Product Grid & Empty Search/Filter State */}
          <ProductGrid
            products={filteredProducts}
            columns={columns}
            emptyMessage={
              searchQuery.trim()
                ? `No products matched "${searchQuery.trim()}"${selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}.`
                : "No pieces match your current filter criteria."
            }
            emptyAction={
              hasActiveFilters ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleClearFilters}
                >
                  Clear Filters
                </Button>
              ) : undefined
            }
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive Shop catalog reading URL parameters and keying state resets cleanly.
 */
export function ShopCatalog() {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category");
  const urlSort = searchParams.get("sort");
  const urlQuery = searchParams.get("q");
  const paramKey = `${urlCategory ?? ""}|${urlSort ?? ""}|${urlQuery ?? ""}`;

  return (
    <ShopCatalogContent
      key={paramKey}
      initialQuery={urlQuery ?? ""}
      initialCategory={parseCategoryParam(urlCategory)}
      initialSort={parseSortParam(urlSort)}
      hasUrlParams={Boolean(urlCategory || urlSort || urlQuery)}
    />
  );
}
