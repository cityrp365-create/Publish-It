import { useI18n } from "@/lib/i18n";
import { Instagram, Facebook, Mail } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="bg-[#f9f8f6] border-t border-border/50 pt-16 pb-8">
      <div className="container-page">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-foreground">PiedChic.</h3>
            <p className="text-muted-foreground max-w-xs leading-relaxed">
              {t('hero.subtitle')}
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="font-bold uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors">{t('nav.home')}</Link></li>
              <li><Link href="/shop" className="hover:text-primary transition-colors">{t('nav.shop')}</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-bold uppercase tracking-widest text-sm">Contact</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="font-semibold">WhatsApp:</span> +212 619 112 272
              </li>
              <li>
                <a href="https://www.instagram.com/piedchic.ma" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary">
                  <Instagram className="w-4 h-4" /> @piedchic.ma
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 mt-16 pt-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} PiedChic. {t('footer.rights')}
        </div>
      </div>
    </footer>
  );
}
