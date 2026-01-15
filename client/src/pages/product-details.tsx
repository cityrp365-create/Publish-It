import { useProduct } from "@/hooks/use-products";
import { useRoute } from "wouter";
import { useI18n } from "@/lib/i18n";
import { useState } from "react";
import { Check, ChevronRight, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function ProductDetails() {
  const [, params] = useRoute("/product/:id");
  const id = parseInt(params?.id || "0");
  const { data: product, isLoading } = useProduct(id);
  const { t } = useI18n();

  const [customSize, setCustomSize] = useState("");
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  if (!product)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Product not found
      </div>
    );

  const handleWhatsAppOrder = () => {
    if (!customSize || !selectedColor) {
      alert("Veuillez saisir votre taille et choisir une couleur");
      return;
    }

    const phoneNumber = "212619112272";
    const text = `Bonjour PiedChic, je souhaite commander:
    \nProduit: ${product.name}
    \nTaille: ${customSize}
    \nCouleur: ${selectedColor}
    \nPrix: ${product.price} DH`;

    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`,
      "_blank",
    );
  };

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="container-page">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Gallery */}
          <div className="space-y-6">
            <div className="aspect-[4/5] bg-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <motion.img
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={
                  product.images[activeImage] ||
                  "https://cdn.salla.sa/mABgo/99e99624-bb90-41d2-917f-bb314fd9eb0a-500x500-lfKAtld5gTuWcTQWhFFeFXFIpPQ2dBgq9tvG2eFu.png"
                }
                className="w-full h-full object-cover"
                alt={product.name}
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={cn(
                      "w-20 h-20 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0",
                      activeImage === idx
                        ? "border-primary"
                        : "border-transparent opacity-70 hover:opacity-100",
                    )}
                  >
                    <img
                      src={img}
                      className="w-full h-full object-cover"
                      alt="thumbnail"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-4">
                <span className="text-2xl font-medium text-primary">
                  {product.price} {t("product.price")}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through decoration-1">
                    {product.originalPrice} {t("product.price")}
                  </span>
                )}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="space-y-6">
              {/* Color Selection */}
              <div className="space-y-3">
                <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  {t("product.color")}
                </span>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        "px-4 py-2 rounded-md border text-sm transition-all",
                        selectedColor === color
                          ? "border-primary bg-primary/5 text-primary ring-1 ring-primary"
                          : "border-border hover:border-primary/50",
                      )}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Input */}
              <div className="space-y-3">
                <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  {t("product.size")}
                </span>
                <div className="flex flex-col gap-2">
                  <input
                    type="text"
                    value={customSize}
                    onChange={(e) => setCustomSize(e.target.value)}
                    placeholder="Saisissez votre taille (ex: 38, 40, XL...)"
                    className="w-full px-4 py-3 rounded-md border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                  <p className="text-xs text-muted-foreground italic">
                    Veuillez entrer la taille souhaitée pour ce produit.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-border">
              <button
                onClick={handleWhatsAppOrder}
                className="w-full btn-primary flex items-center justify-center gap-3 text-lg py-4"
              >
                <MessageCircle className="w-5 h-5" />
                {t("product.addToCart")}
              </button>
              <p className="text-xs text-center mt-4 text-muted-foreground">
                Commande directe via WhatsApp. Paiement à la livraison.
              </p>
            </div>

            {/* Accordion style info */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Check className="w-4 h-4 text-primary" /> Livraison gratuite à
                partir de 500 DH
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Check className="w-4 h-4 text-primary" /> Retour sous 7 jours
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
