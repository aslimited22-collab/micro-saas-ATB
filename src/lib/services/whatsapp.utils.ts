/**
 * WhatsApp Utility Functions
 * These are client-safe utility functions that don't require server actions
 */

/**
 * Format phone number for WhatsApp
 */
export function formatPhoneForWhatsApp(phone: string): string {
  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, '');
  
  // Ensure it starts with country code (55 for Brazil)
  if (!cleaned.startsWith('55') && cleaned.length === 11) {
    return `55${cleaned}`;
  }
  
  return cleaned;
}

/**
 * Check if WhatsApp is configured
 */
export function isWhatsAppConfigured(): boolean {
  return !!(
    process.env.WHATSAPP_API_TOKEN &&
    process.env.WHATSAPP_PHONE_NUMBER_ID &&
    process.env.WHATSAPP_BUSINESS_ACCOUNT_ID
  );
}

/**
 * Validate WhatsApp phone number format
 */
export function isValidWhatsAppNumber(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, '');
  // Brazilian numbers: 13 digits with country code (55)
  return cleaned.length === 13 && cleaned.startsWith('55');
}
