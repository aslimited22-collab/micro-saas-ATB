'use server';

/**
 * WhatsApp Integration Service
 * 
 * This service provides the foundation for WhatsApp Business API integration.
 * Replace the placeholder functions with actual API calls when ready.
 * 
 * Required Environment Variables:
 * - WHATSAPP_API_TOKEN
 * - WHATSAPP_PHONE_NUMBER_ID
 * - WHATSAPP_BUSINESS_ACCOUNT_ID
 */

interface WhatsAppMessage {
  to: string; // Phone number with country code (e.g., "5511999999999")
  body: string;
  templateName?: string;
  templateParams?: Record<string, string>;
}

interface WhatsAppMessageResponse {
  success: boolean;
  messageId?: string;
  error?: string;
}

/**
 * Send a text message via WhatsApp
 */
export async function sendWhatsAppMessage(params: WhatsAppMessage): Promise<WhatsAppMessageResponse> {
  try {
    // TODO: Replace with actual WhatsApp Business API call
    // const response = await fetch(`https://graph.facebook.com/v18.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.WHATSAPP_API_TOKEN}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     messaging_product: 'whatsapp',
    //     to: params.to,
    //     type: 'text',
    //     text: { body: params.body }
    //   })
    // });
    
    // const data = await response.json();
    
    // if (!response.ok) {
    //   throw new Error(data.error?.message || 'Failed to send message');
    // }
    
    // return {
    //   success: true,
    //   messageId: data.messages[0]?.id
    // };

    // Placeholder response
    console.log('[WhatsApp] Would send message:', params);
    return {
      success: true,
      messageId: `mock_${Date.now()}`,
    };
  } catch (error: any) {
    console.error('[WhatsApp] Error sending message:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

/**
 * Send a template message via WhatsApp
 */
export async function sendWhatsAppTemplate(params: WhatsAppMessage): Promise<WhatsAppMessageResponse> {
  try {
    if (!params.templateName) {
      throw new Error('Template name is required');
    }

    // TODO: Replace with actual WhatsApp Business API call
    // const components = params.templateParams 
    //   ? Object.entries(params.templateParams).map(([key, value]) => ({
    //       type: 'body',
    //       parameters: [{ type: 'text', text: value }]
    //     }))
    //   : [];

    // const response = await fetch(`https://graph.facebook.com/v18.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.WHATSAPP_API_TOKEN}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     messaging_product: 'whatsapp',
    //     to: params.to,
    //     type: 'template',
    //     template: {
    //       name: params.templateName,
    //       language: { code: 'pt_BR' },
    //       components
    //     }
    //   })
    // });

    // Placeholder response
    console.log('[WhatsApp] Would send template:', params);
    return {
      success: true,
      messageId: `mock_template_${Date.now()}`,
    };
  } catch (error: any) {
    console.error('[WhatsApp] Error sending template:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

/**
 * Process incoming WhatsApp webhook
 */
export async function processWhatsAppWebhook(webhookData: any) {
  try {
    // TODO: Implement webhook processing
    // 1. Verify webhook signature
    // 2. Extract message data
    // 3. Create/update customer
    // 4. Log conversation
    // 5. Trigger appropriate workflow

    console.log('[WhatsApp] Webhook received:', webhookData);

    // Example structure:
    // const message = webhookData.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
    // if (message) {
    //   const from = message.from; // Phone number
    //   const body = message.text?.body;
    //   const timestamp = message.timestamp;
    //   
    //   // Process message...
    // }

    return { success: true };
  } catch (error: any) {
    console.error('[WhatsApp] Webhook processing error:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Verify webhook signature (for security)
 */
export function verifyWhatsAppWebhook(signature: string, body: string): boolean {
  try {
    // TODO: Implement signature verification
    // const crypto = require('crypto');
    // const hmac = crypto.createHmac('sha256', process.env.WHATSAPP_APP_SECRET);
    // hmac.update(body);
    // const expectedSignature = hmac.digest('hex');
    // return signature === `sha256=${expectedSignature}`;

    // Placeholder - always return true in development
    return true;
  } catch (error) {
    console.error('[WhatsApp] Signature verification error:', error);
    return false;
  }
}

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
