"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { PRIMARY_NAV_ITEMS } from "@/data";
import { cn, SITE_CONFIG } from "@/lib";
import { selectCartCount, useCartStore } from "@/store";
import { Container } from "@/components/ui";
import { MobileMenu } from "./MobileMenu";

/**
 * Sticky editorial header with left-aligned logo, primary links, search bar toggle,
 * visual account indicator, and live Zustand shopping bag counter.
 */
export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const cartCount = useCartStore(selectCartCount);
  const openCart = useCartStore((state) => state.openCart);

  useEffect(() => {
    if (!searchOpen) return;

    searchInputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen]);

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    if (trimmed) {
      router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
      setSearchQuery("");
    } else {
      router.push("/shop");
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between gap-3 sm:gap-6">
          {/* Left: Brand logo + Desktop navigation */}
          <div className="flex items-center gap-6 lg:gap-12">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="inline-flex h-9 w-9 -ml-2 items-center justify-center text-primary transition-colors duration-200 hover:text-accent md:hidden cursor-pointer"
              >
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <Link
                href="/"
                className="text-sm font-medium uppercase tracking-[0.2em] text-primary transition-opacity duration-200 hover:opacity-75 sm:text-base sm:tracking-[0.28em]"
              >
                {SITE_CONFIG.name}
              </Link>
            </div>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-7 md:flex lg:gap-9"
            >
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "relative py-1 text-[11px] uppercase tracking-[0.16em] transition-colors duration-200",
                      isActive
                        ? "font-medium text-primary after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-primary"
                        : "text-secondary hover:text-primary",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Utility icons */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              className="inline-flex h-8 w-8 items-center justify-center text-primary transition-colors duration-200 hover:text-accent cursor-pointer"
            >
              {searchOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Search className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>

            <span
              role="img"
              aria-label="Account"
              title="Account"
              className="inline-flex h-8 w-8 items-center justify-center text-primary/80 transition-colors duration-200 hover:text-primary"
            >
              <User className="h-4 w-4" strokeWidth={1.5} />
            </span>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping bag, ${cartCount} items`}
              className="group relative inline-flex h-8 items-center gap-1.5 pl-1 text-primary transition-colors duration-200 hover:text-accent cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
              <span className="inline-flex min-w-5 items-center justify-center border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none text-primary transition-colors duration-200 group-hover:border-accent group-hover:text-primary">
                {cartCount}
              </span>
            </button>
          </div>
        </Container>

        {/* Minimalist expandable search bar */}
        {searchOpen && (
          <div className="border-t border-border bg-background">
            <Container className="py-3.5">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-3"
              >
                <Search
                  className="h-4 w-4 shrink-0 text-secondary"
                  strokeWidth={1.5}
                />
                <label htmlFor="header-search-input" className="sr-only">
                  Search Shopora catalog
                </label>
                <input
                  id="header-search-input"
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search coats, knitwear, leather goods..."
                  className="w-full bg-transparent text-xs tracking-wide text-primary placeholder:text-secondary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="text-[11px] uppercase tracking-[0.14em] text-secondary transition-colors duration-200 hover:text-primary cursor-pointer"
                >
                  Close
                </button>
              </form>
            </Container>
          </div>
        )}
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
