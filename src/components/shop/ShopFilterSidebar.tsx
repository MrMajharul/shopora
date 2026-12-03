"use client";

import { RotateCcw, Search, X } from "lucide-react";
import { cn } from "@/lib";
import {
  CATEGORY_FILTER_OPTIONS,
  type CategoryFilterValue,
} from "./shop-filters";

interface ShopFilterSidebarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: CategoryFilterValue;
  onCategoryChange: (category: CategoryFilterValue) => void;
  categoryCounts: Record<CategoryFilterValue, number>;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

/**
 * Desktop editorial sidebar with product search, category filter list, and reset action.
 */
export function ShopFilterSidebar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categoryCounts,
  hasActiveFilters,
  onClearFilters,
}: ShopFilterSidebarProps) {
  return (
    <aside
      aria-label="Product filters"
      className="hidden space-y-8 lg:col-span-3 lg:block"
    >
      {/* Search by product name */}
      <div className="space-y-3 border-b border-border pb-7">
        <label
          htmlFor="shop-desktop-search"
          className="block text-[11px] font-medium uppercase tracking-[0.16em] text-primary"
        >
          Search
        </label>
        <div className="relative flex items-center border border-border bg-surface-elevated transition-colors focus-within:border-primary">
          <Search
            className="ml-3 h-3.5 w-3.5 shrink-0 text-secondary"
            strokeWidth={1.5}
          />
          <input
            id="shop-desktop-search"
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by name..."
            className="h-10 w-full bg-transparent px-2.5 text-xs text-primary placeholder:text-secondary focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search query"
              className="mr-2 inline-flex h-6 w-6 items-center justify-center text-secondary transition-colors hover:text-primary cursor-pointer"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter List */}
      <div className="space-y-4 border-b border-border pb-7">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
          Categories
        </h2>
        <ul className="space-y-1.5">
          {CATEGORY_FILTER_OPTIONS.map((category) => {
            const isSelected = selectedCategory === category;
            const count = categoryCounts[category] ?? 0;

            return (
              <li key={category}>
                <button
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  aria-pressed={isSelected}
                  className={cn(
                    "flex w-full items-center justify-between py-2 text-left text-xs transition-colors duration-200 cursor-pointer",
                    isSelected
                      ? "font-medium text-primary"
                      : "text-secondary hover:text-primary",
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-colors duration-200",
                        isSelected ? "bg-accent" : "bg-transparent",
                      )}
                    />
                    <span>{category}</span>
                  </span>
                  <span className="font-mono text-[11px] text-secondary">
                    ({count})
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          className="inline-flex w-full items-center justify-center gap-2 border border-border bg-surface py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-primary transition-colors duration-200 hover:border-primary hover:bg-background cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Clear Filters</span>
        </button>
      )}
    </aside>
  );
}
