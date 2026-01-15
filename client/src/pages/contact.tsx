import { useI18n } from "@/lib/i18n";
import { Phone } from "lucide-react";

export default function Contact() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen bg-white py-24">
      <div className="container-page">
        <div className="max-w-3xl mx-auto space-y-16 text-center">
          
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-serif font-bold">{t('contact.title')}</h1>
            <p className="text-muted-foreground text-lg">
              {t('contact.text')}
            </p>
          </div>

          <div className="flex justify-center">
            <div className="p-8 bg-[#f9f8f6] rounded-2xl flex flex-col items-center gap-4 hover:shadow-lg transition-shadow min-w-[300px]">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary shadow-sm">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-lg">WhatsApp</h3>
              <p className="text-muted-foreground">+212 619 112 272</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
