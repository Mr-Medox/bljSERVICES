import { Banner } from "@/lib/types/admin";
import { format } from "date-fns";
import { fr, enUS } from "date-fns/locale";

export function parseDynamicBannerText(text: string | undefined, banner: Banner, language: 'en' | 'fr' = 'en'): string {
  if (!text) return "";
  if (!banner.offer) return text;

  let parsedText = text;

  // Replace {discount}
  if (banner.offer && parsedText.includes('{discount}')) {
    const discount = banner.offer.discountValue ?? (banner.offer as any).discount_value ?? 0;
    parsedText = parsedText.replace(/{discount}/g, discount.toString());
  }

  // Replace {date}
  if (parsedText.includes('{date}')) {
    const locale = language === 'fr' ? fr : enUS;
    let formattedDate = "";
    
    const offerEndDate = banner.offer.validUntil ?? (banner.offer as any).end_date;
    if (offerEndDate) {
      formattedDate = format(new Date(offerEndDate), 'dd/MM/yyyy', { locale });
    }
    
    parsedText = parsedText.replace(/{date}/g, formattedDate);
  }

  return parsedText;
}
