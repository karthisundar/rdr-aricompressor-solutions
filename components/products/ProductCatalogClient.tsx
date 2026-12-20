"use client";

import { useState, useMemo, useEffect } from "react";
import { Search, X, SlidersHorizontal, RotateCcw } from "lucide-react";
import { products, filterCategories } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

export function ProductCatalogClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All Products");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat && (filterCategories as readonly string[]).includes(cat)) {
      setSelectedCategory(cat);
    }
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCat =
        selectedCategory === "All Products" || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All Products");
  };

  const hasActiveFilter =
    searchQuery.trim() !== "" || selectedCategory !== "All Products";

  return (
    <div>
      <div className="rounded-xl border border-[#293746] bg-[#151E28] p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A7B3C2]"
              aria-hidden
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, categories, or applications..."
              aria-label="Search air compressor products"
              className="w-full rounded-md border border-[#293746] bg-[#0B0F14] py-2.5 pl-10 pr-10 text-sm text-[#F5F7FA] placeholder:text-[#A7B3C2]/65 focus:border-[#F28C28] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#A7B3C2] hover:bg-[#1C2733] hover:text-[#F5F7FA]"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 text-xs font-medium text-[#A7B3C2]">
            <span className="inline-flex items-center gap-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#F28C28]" aria-hidden />
              Showing{" "}
              <strong className="text-[#F5F7FA]">{filteredProducts.length}</strong>{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-md border border-[#293746] bg-[#1C2733] px-2.5 py-1.5 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#F28C28] hover:text-[#F28C28]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden />
                Reset
              </button>
            )}
          </div>
        </div>

        <div
          className="mt-4 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter products by category"
        >
          {filterCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28] ${
                  active
                    ? "border-[#F28C28] bg-[#F28C28] text-[#0B0F14]"
                    : "border-[#293746] bg-[#0B0F14] text-[#A7B3C2] hover:border-[#F28C28]/60 hover:text-[#F5F7FA]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} priority={i < 3} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-xl border border-[#293746] bg-[#151E28] px-6 py-16 text-center">
          <p className="text-lg font-bold text-[#F5F7FA]">No matching products found</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#A7B3C2]">
            Try clearing your search term or selecting a different product
            category to browse our catalog.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#F28C28] px-5 py-2.5 text-sm font-bold text-[#0B0F14] transition-colors hover:bg-[#FFA448]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
            Show All Products
          </button>
        </div>
      )}
    </div>
  );
}
