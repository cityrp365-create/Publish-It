import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/product/product-card";
import { useI18n } from "@/lib/i18n";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function Shop() {
  const { t } = useI18n();
  const { data: products, isLoading } = useProducts();
  const [filter, setFilter] = useState("all");

  // Mock categories based on unique categories in DB + 'all'
  // In a real app, fetch these or derive from product list
  const categories = [];

  const filteredProducts = products?.filter(
    (p) => filter === "all" || p.category?.toLowerCase() === filter,
  );

  return (
    <div className="min-h-screen bg-white py-12 md:py-24">
      <div className="container-page space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold">
            {t("nav.shop")}
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            {t("hero.subtitle")}
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 capitalize",
                filter === cat
                  ? "bg-foreground text-background shadow-lg scale-105"
                  : "bg-secondary/50 text-foreground hover:bg-secondary",
              )}
            >
              {cat === "all" ? t("shop.all") : cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="space-y-4 animate-pulse">
                <div className="bg-gray-200 aspect-[4/5] rounded-xl" />
                <div className="h-4 bg-gray-200 w-3/4 rounded" />
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12"
          >
            {filteredProducts?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {filteredProducts?.length === 0 && (
              <div className="col-span-full text-center py-24 text-muted-foreground">
                No products found.
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
