import { Link } from "wouter";
import { Product } from "@shared/schema";
import { useI18n } from "@/lib/i18n";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { t } = useI18n();

  // Use the first image or a placeholder
  const image =
    product.images?.[0] ||
    "https://cdn.salla.sa/mABgo/99e99624-bb90-41d2-917f-bb314fd9eb0a-500x500-lfKAtld5gTuWcTQWhFFeFXFIpPQ2dBgq9tvG2eFu.png";

  return (
    <Link href={`/product/${product.id}`} className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-xl bg-gray-100 aspect-[4/5] mb-4">
        {/* Image Zoom Effect */}
        <motion.img
          src={image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />

        {/* Badge if Sale */}
        {product.originalPrice && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-sm uppercase tracking-widest">
            Sale
          </div>
        )}
      </div>

      <div className="space-y-1">
        <h3 className="font-serif text-lg font-medium text-foreground group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-3 text-sm">
          <span className="font-semibold text-foreground">
            {product.price} {t("product.price")}
          </span>
          {product.originalPrice && (
            <span className="text-muted-foreground line-through decoration-1 text-xs">
              {product.originalPrice} {t("product.price")}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
