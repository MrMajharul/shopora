"use client";

import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect } from "react";
import { cn } from "@/lib";
import type { SortOption } from "@/types";
import {
  CATEGORY_FILTER_OPTIONS,
  SORT_OPTIONS,
  type CategoryFilterValue,
} from "./shop-filters";

interface ShopMobileFiltersProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: CategoryFilterValue;
  onCategoryChange: (category: CategoryFilterValue) => void;
  categoryCounts: Record<CategoryFilterValue, number>;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  resultCount: number;
}

/**
 * Mobile-first search bar, quick category pills, and slide-over filter/sort drawer.
 */
export function ShopMobileFilters({
  isOpen,
  onClose,
  onOpen,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categoryCounts,
  sortBy,
  onSortChange,
  hasActiveFilters,
  onClearFilters,
  resultCount,
}: ShopMobileFiltersProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div className="space-y-4 lg:hidden">
      {/* Search + Filter Drawer Trigger Row */}
      <div className="flex items-stretch gap-2.5">
        <div className="relative flex flex-1 items-center border border-border bg-surface-elevated focus-within:border-primary">
          <Search
            className="ml-3 h-3.5 w-3.5 shrink-0 text-secondary"
            strokeWidth={1.5}
          />
          <label htmlFor="shop-mobile-search" className="sr-only">
            Search products
          </label>
          <input
            id="shop-mobile-search"
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search pieces..."
            className="h-10 w-full bg-transparent px-2.5 text-xs text-primary placeholder:text-secondary focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search query"
              className="mr-2 inline-flex h-6 w-6 items-center justify-center text-secondary hover:text-primary cursor-pointer"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onOpen}
          className="inline-flex h-10 shrink-0 items-center gap-2 border border-border bg-background px-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-primary transition-colors hover:border-primary sm:px-4 cursor-pointer"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Filter</span>
          <span className="hidden min-[380px]:inline">&amp; Sort</span>
        </button>
      </div>

      {/* Scrollable Quick Category Pills */}
      <div
        className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6"
        role="group"
        aria-label="Category filter shortcuts"
      >
        {CATEGORY_FILTER_OPTIONS.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              aria-pressed={isSelected}
              className={cn(
                "shrink-0 border px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer",
                isSelected
                  ? "border-primary bg-primary text-background"
                  : "border-border bg-background text-primary/80 hover:border-primary/50",
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Mobile Slide-Over Filter Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Filter and sort collection"
        >
          <div
            className="fixed inset-0 bg-primary/30 backdrop-blur-[2px]"
            onClick={onClose}
            aria-hidden="true"
          />

          <div className="relative z-10 flex h-full w-full max-w-sm flex-col border-l border-border bg-background">
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
                Filter &amp; Sort
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close filters"
                className="inline-flex h-8 w-8 items-center justify-center text-primary hover:text-accent cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
              {/* Categories */}
              <div className="space-y-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
                  Categories
                </p>
                <div className="space-y-1">
                  {CATEGORY_FILTER_OPTIONS.map((category) => {
                    const isSelected = selectedCategory === category;
                    const count = categoryCounts[category] ?? 0;

                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => onCategoryChange(category)}
                        aria-pressed={isSelected}
                        className={cn(
                          "flex w-full items-center justify-between border-b border-border/60 py-3 text-left text-xs transition-colors cursor-pointer",
                          isSelected
                            ? "font-medium text-primary"
                            : "text-secondary hover:text-primary",
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              isSelected ? "bg-accent" : "bg-transparent",
                            )}
                          />
                          <span>{category}</span>
                        </span>
                        <span className="font-mono text-[11px] text-secondary">
                          ({count})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sort */}
              <div className="space-y-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
                  Sort By
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {SORT_OPTIONS.map((option) => {
                    const isSelected = sortBy === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => onSortChange(option.value)}
                        aria-pressed={isSelected}
                        className={cn(
                          "flex items-center justify-between border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer",
                          isSelected
                            ? "border-primary bg-primary text-background"
                            : "border-border bg-background text-primary hover:border-primary/50",
                        )}
                      >
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-border px-6 py-4">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onClearFilters}
                  className="inline-flex h-11 items-center justify-center gap-1.5 border border-border px-4 text-[11px] font-medium uppercase tracking-[0.14em] text-primary hover:border-primary cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Reset</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 flex-1 items-center justify-center bg-primary px-6 text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors hover:bg-primary/90 cursor-pointer"
              >
                View {resultCount} {resultCount === 1 ? "Piece" : "Pieces"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
