import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'FR' | 'EN' | 'AR';

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  FR: {
    'nav.home': 'Accueil',
    'nav.shop': 'Boutique',
    'nav.contact': 'Contact',
    'hero.title': 'Confort et élégance à chaque pas',
    'hero.subtitle': 'Découvrez notre nouvelle collection de sabots artisanaux.',
    'hero.cta': 'Voir la collection',
    'featured.title': 'Nos Favoris',
    'shop.filters': 'Filtres',
    'shop.all': 'Tout',
    'product.price': 'DH',
    'product.addToCart': 'Commander via WhatsApp',
    'product.size': 'Taille',
    'product.color': 'Couleur',
    'product.description': 'Description',
    'contact.title': 'Contactez-nous',
    'contact.text': 'Nous sommes là pour vous aider.',
    'footer.rights': 'Tous droits réservés.',
    'reviews.title': 'Avis Clients',
    'reviews.write': 'Écrire un avis',
  },
  EN: {
    'nav.home': 'Home',
    'nav.shop': 'Shop',
    'nav.contact': 'Contact',
    'hero.title': 'Comfort and elegance in every step',
    'hero.subtitle': 'Discover our new collection of artisanal sabots.',
    'hero.cta': 'Shop Collection',
    'featured.title': 'Our Favorites',
    'shop.filters': 'Filters',
    'shop.all': 'All',
    'product.price': 'MAD',
    'product.addToCart': 'Order via WhatsApp',
    'product.size': 'Size',
    'product.color': 'Color',
    'product.description': 'Description',
    'contact.title': 'Contact Us',
    'contact.text': 'We are here to help you.',
    'footer.rights': 'All rights reserved.',
    'reviews.title': 'Customer Reviews',
    'reviews.write': 'Write a Review',
  },
  AR: {
    'nav.home': 'الرئيسية',
    'nav.shop': 'المتجر',
    'nav.contact': 'اتصل بنا',
    'hero.title': 'راحة وأناقة في كل خطوة',
    'hero.subtitle': 'اكتشفي مجموعتنا الجديدة من الصابون الحرفي.',
    'hero.cta': 'تسوقي المجموعة',
    'featured.title': 'المفضلة لدينا',
    'shop.filters': 'تصفية',
    'shop.all': 'الكل',
    'product.price': 'درهم',
    'product.addToCart': 'اطلب عبر واتساب',
    'product.size': 'المقاس',
    'product.color': 'اللون',
    'product.description': 'الوصف',
    'contact.title': 'اتصل بنا',
    'contact.text': 'نحن هنا لمساعدتك.',
    'footer.rights': 'جميع الحقوق محفوظة.',
    'reviews.title': 'آراء العملاء',
    'reviews.write': 'أكتب ريك',
  }
};

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('FR');

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  const isRTL = language === 'AR';

  return (
    <I18nContext.Provider value={{ language, setLanguage, t, isRTL }}>
      <div dir={isRTL ? 'rtl' : 'ltr'}>
        {children}
      </div>
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
