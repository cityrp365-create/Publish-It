import { Link, useLocation } from "wouter";
import { useI18n } from "@/lib/i18n";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import logoImage from "@assets/generated_images/minimalist_chic_logo_for_piedchic..png";

export function Navbar() {
  const { t, language, setLanguage } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/shop", label: t("nav.shop") },
    { href: "/contact", label: t("nav.contact") },
  ];

  const languages = ["FR", "EN", "AR"] as const;

  return (
    <nav className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="container-page flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <img src={logoImage} alt="PiedChic Logo" className="h-12 w-auto object-contain" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={cn(
              "text-sm uppercase tracking-widest font-medium hover:text-primary transition-colors",
              location === link.href ? "text-primary border-b border-primary" : "text-foreground/80"
            )}>
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center space-x-6">
          <div className="flex items-center space-x-2 text-sm font-medium">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={cn(
                  "hover:text-primary transition-colors px-1",
                  language === lang ? "text-primary font-bold" : "text-muted-foreground"
                )}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden p-2 text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-border overflow-hidden bg-background"
          >
            <div className="flex flex-col p-6 space-y-4">
              {links.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  className="text-lg font-serif font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 flex gap-4 border-t border-border mt-4">
                 {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setLanguage(lang);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "text-sm font-medium px-3 py-1 rounded-full border",
                      language === lang ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground"
                    )}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
