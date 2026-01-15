import { useI18n } from "@/lib/i18n";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { t } = useI18n();
  const { data: featuredProducts, isLoading } = useProducts({
    isFeatured: true,
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center bg-[#f2efeb] overflow-hidden">
        <div className="container-page relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-3 py-1 border border-primary/30 rounded-full text-xs uppercase tracking-widest text-primary font-medium">
              New Collection 2025
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight text-foreground">
              {t("hero.title")}
            </h1>
            <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
              {t("hero.subtitle")}
            </p>
            <Link href="/shop">
              <button className="btn-primary flex items-center gap-2 group">
                {t("hero.cta")}{" "}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>

          <motion.div
            className="relative hidden md:block"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            {/* Artistic Shape Blob */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/40 rounded-full blur-3xl" />

            {/* Hero Image */}
            {/* woman wearing beige sandals outdoor summer */}
            <img
              src="https://uggmaroc.ma/img/cms/AW25_Aug_UGG_Website_Dropdown_Nav_Gifts_Womens_EC_8730.jpg"
              alt="Elegant Shoes"
              className="w-full h-auto rounded-[2rem] shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700"
            />
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/20 -skew-x-12 translate-x-1/3" />
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="container-page">
          <div className="flex flex-col items-center text-center mb-16 space-y-4">
            <h2 className="text-4xl font-serif">{t("featured.title")}</h2>
            <div className="w-24 h-1 bg-primary/20 rounded-full" />
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-4 animate-pulse">
                  <div className="bg-gray-200 aspect-[4/5] rounded-xl" />
                  <div className="h-4 bg-gray-200 w-3/4 rounded" />
                  <div className="h-4 bg-gray-200 w-1/4 rounded" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
              {featuredProducts?.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="mt-16 text-center">
            <Link href="/shop">
              <button className="btn-outline">{t("shop.all")}</button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Badges / Info */}
      <section className="py-24 bg-[#f9f8f6]">
        <div className="container-page grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm text-primary">
              <Star className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-serif">Qualité Artisanale</h3>
            <p className="text-muted-foreground">
              Fabriqué à la main avec passion et expertise au Maroc.
            </p>
          </div>
          <div className="space-y-4">
            {/* Using Lucide icons for these concepts */}
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm text-primary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <h3 className="text-xl font-serif">Paiement Sécurisé</h3>
            <p className="text-muted-foreground">
              Commandez en toute confiance avec paiement à la livraison.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm text-primary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
            </div>
            <h3 className="text-xl font-serif">Livraison Rapide</h3>
            <p className="text-muted-foreground">
              Livraison partout au Maroc sous 24-48h.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
