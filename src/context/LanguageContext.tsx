'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'ta';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string, fallback?: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Top banner & Header
    'top.tagline': "Pollachi's Trusted Footwear Shop • 25 Years of Trust",
    'top.shipping': 'Pan-India Shipping • UPI Payments Only',
    'top.slipperOffer': 'UP TO 15% OFF ON SLIPPERS',
    'nav.home': 'Home',
    'nav.shop': 'Shop',
    'nav.men': 'Men',
    'nav.women': 'Women',
    'nav.kids': 'Kids',
    'nav.shoes': 'Shoes',
    'nav.bags': 'Bags',
    'nav.accessories': 'Accessories',
    'nav.rainwear': 'Rainwear',
    'nav.wholesale': 'Wholesale',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.sizeGuide': 'Size Guide',
    'nav.searchPlaceholder': 'Search slippers, shoes, bags...',

    // Product & Sizing
    'product.selectSize': 'Select Size (UK / India)',
    'product.selectColour': 'Select Colour',
    'product.addToCart': 'ADD TO CART',
    'product.buyNowWhatsApp': 'ORDER VIA WHATSAPP',
    'product.inStock': 'In Stock',
    'product.outOfStock': 'Out of Stock',
    'product.notifyWhatsApp': 'Notify Me on WhatsApp',
    'product.comfortType': 'Comfort & Sole Type',
    'product.reviews': 'Customer Reviews',
    'product.writeReview': 'Write a Review',
    'product.codNotice': 'Cash on Delivery (COD) is NOT available. We accept secure UPI payments only.',
    'product.slipperOfferBadge': 'Flat 15% OFF on Slippers',

    // Cart & Checkout
    'cart.title': 'Shopping Cart',
    'cart.empty': 'Your cart is empty',
    'cart.subtotal': 'Subtotal',
    'cart.delivery': 'Delivery Charge',
    'cart.total': 'Total Payable',
    'cart.checkoutBtn': 'PROCEED TO CHECKOUT',
    'checkout.title': 'Checkout & UPI Payment',
    'checkout.shippingAddress': 'Shipping Address',
    'checkout.pollachiBadge': 'Pollachi Local Express Dispatch Qualified!',
    'checkout.panIndiaBadge': 'Pan-India Courier Dispatch',
    'checkout.upiInstructions': 'Pay with UPI (GPay / PhonePe / Paytm)',
    'checkout.utrLabel': 'Enter 12-digit UPI Reference / UTR Number (Optional)',
    'checkout.confirmPaymentBtn': 'YES, PAYMENT COMPLETED',
    'checkout.payLaterBtn': 'I WILL PAY LATER VIA WHATSAPP',

    // Wholesale & Footer
    'wholesale.title': 'Wholesale & Bulk Orders',
    'wholesale.subtitle': 'Direct factory pricing for footwear retailers & distributors',
    'wholesale.cartonPack': 'Buy Full Carton (12 Pairs Assorted Sizes)',
    'footer.trusted': '25 Years of Trusted Footwear in Pollachi',
    'footer.upiOnly': 'UPI Payments Only. Cash on Delivery is strictly not available.',
  },
  ta: {
    // Top banner & Header
    'top.tagline': 'பொள்ளாச்சியின் நம்பகமான காலணி கடை • 25 வருட நம்பிக்கை',
    'top.shipping': 'இந்தியா முழுவதும் டெலிவரி • UPI மூலம் மட்டுமே பணம் செலுத்துதல்',
    'top.slipperOffer': 'செருப்புகளுக்கு 15% வரை சிறப்பு தள்ளுபடி',
    'nav.home': 'முகப்பு',
    'nav.shop': 'அனைத்து காலணிகள்',
    'nav.men': 'ஆண்கள்',
    'nav.women': 'பெண்கள்',
    'nav.kids': 'குழந்தைகள்',
    'nav.shoes': 'ஷூக்கள்',
    'nav.bags': 'பைகள்',
    'nav.accessories': 'பொருட்கள்',
    'nav.rainwear': 'மழைக்கால உடைகள்',
    'nav.wholesale': 'மொத்த விற்பனை',
    'nav.about': 'எங்களைப் பற்றி',
    'nav.contact': 'தொடர்புக்கு',
    'nav.sizeGuide': 'அளவு வழிகாட்டி',
    'nav.searchPlaceholder': 'செருப்புகள், ஷூக்கள் தேடவும்...',

    // Product & Sizing
    'product.selectSize': 'அளவைத் தேர்ந்தெடுக்கவும் (UK / இந்தியா)',
    'product.selectColour': 'வண்ணத்தைத் தேர்ந்தெடுக்கவும்',
    'product.addToCart': 'கார்ட்டில் சேர்க்கவும்',
    'product.buyNowWhatsApp': 'வாட்ஸ்அப் மூலம் ஆர்டர் செய்க',
    'product.inStock': 'இருப்பில் உள்ளது',
    'product.outOfStock': 'இருப்பு தீர்ந்துவிட்டது',
    'product.notifyWhatsApp': 'வாட்ஸ்அப்பில் எனக்குத் தெரிவிக்கவும்',
    'product.comfortType': 'குஷன் & சோல் வகை',
    'product.reviews': 'வாடிக்கையாளர் மதிப்புரைகள்',
    'product.writeReview': 'மதிப்புரை எழுதவும்',
    'product.codNotice': 'பணம் பெற்றுக்கொண்டு வழங்குதல் (COD) வசதி இல்லை. பாதுகாப்பான UPI மூலம் மட்டுமே பணம் செலுத்த முடியும்.',
    'product.slipperOfferBadge': 'செருப்புகளுக்கு 15% நேரடி தள்ளுபடி',

    // Cart & Checkout
    'cart.title': 'உங்கள் கார்ட்',
    'cart.empty': 'கார்ட்டில் பொருட்கள் எதுவும் இல்லை',
    'cart.subtotal': 'பொருட்களின் தொகை',
    'cart.delivery': 'டெலிவரி கட்டணம்',
    'cart.total': 'மொத்த தொகை',
    'cart.checkoutBtn': 'பணம் செலுத்த தொடரவும்',
    'checkout.title': 'டெலிவரி முகவரி & UPI கட்டணம்',
    'checkout.pollachiBadge': 'பொள்ளாச்சி உள்ளூர் விரைவு டெலிவரி தகுதி பெற்றது!',
    'checkout.panIndiaBadge': 'இந்தியா முழுவதும் கூரியர் டெலிவரி',
    'checkout.upiInstructions': 'UPI மூலம் பணம் செலுத்துங்கள் (GPay / PhonePe / Paytm)',
    'checkout.utrLabel': '12 இலக்க UPI பரிவர்த்தனை எண் (UTR - விருப்பப்பட்டால்)',
    'checkout.confirmPaymentBtn': 'ஆம், பணம் செலுத்திவிட்டேன்',
    'checkout.payLaterBtn': 'வாட்ஸ்அப்பில் பின்னர் செலுத்துகிறேன்',

    // Wholesale & Footer
    'wholesale.title': 'மொத்த விற்பனை & வணிக ஆர்டர்கள்',
    'wholesale.subtitle': 'சில்லறை விற்பனையாளர்களுக்கான நேரடி மொத்த விலை',
    'wholesale.cartonPack': 'முழு பெட்டி வாங்கவும் (12 ஜோடிகள் கலவை அளவுகள்)',
    'footer.trusted': 'பொள்ளாச்சியில் 25 ஆண்டுகள் மக்கள் நம்பிக்கை பெற்ற காலணி அங்காடி',
    'footer.upiOnly': 'UPI மூலம் மட்டுமே பணம் செலுத்த முடியும். கேஷ் ஆன் டெலிவரி இல்லை.',
  },
};

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (key: string, fallback?: string) => fallback || key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ksm_language') as Language;
      if (saved && (saved === 'en' || saved === 'ta')) {
        setLanguageState(saved);
      }
    } catch (e) {
      // Ignore localStorage errors
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('ksm_language', lang);
    } catch (e) {
      // Ignore localStorage errors
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ta' : 'en');
  };

  const t = (key: string, fallback?: string): string => {
    const dict = translations[language] || translations.en;
    if (dict[key]) return dict[key];
    if (translations.en[key]) return translations.en[key];
    return fallback || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
