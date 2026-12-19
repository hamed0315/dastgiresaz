
export const WHATSAPP_NUMBER = "989363174359";
export const WHATSAPP_DISPLAY = "۰۹۳۶۳۱۷۴۳۵۹";
export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
