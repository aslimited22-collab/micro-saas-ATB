import { NextRequest, NextResponse } from 'next/server';
import { processWhatsAppWebhook, verifyWhatsAppWebhook } from '@/lib/services/whatsapp.service';

/**
 * WhatsApp Webhook Endpoint
 * 
 * This endpoint receives incoming messages from WhatsApp Business API
 * 
 * Setup Instructions:
 * 1. Deploy this app to production
 * 2. In Meta Developer Console, set webhook URL: https://yourdomain.com/api/webhooks/whatsapp
 * 3. Set verify token in Meta console (match WHATSAPP_VERIFY_TOKEN in .env)
 * 4. Subscribe to 'messages' webhook event
 */

// Webhook verification (GET request from Meta)
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  // Check if a token and mode were sent
  if (mode && token) {
    // Check the mode and token sent are correct
    if (mode === 'subscribe' && token === process.env.WHATSAPP_VERIFY_TOKEN) {
      // Respond with 200 OK and challenge token from the request
      console.log('[WhatsApp] Webhook verified successfully');
      return new NextResponse(challenge, { status: 200 });
    } else {
      // Respond with '403 Forbidden' if verify tokens do not match
      console.error('[WhatsApp] Webhook verification failed');
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
  }

  return NextResponse.json({ error: 'Bad Request' }, { status: 400 });
}

// Webhook event handling (POST request from Meta)
export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('x-hub-signature-256') || '';

    // Verify webhook signature for security
    if (!verifyWhatsAppWebhook(signature, body)) {
      console.error('[WhatsApp] Invalid webhook signature');
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }

    const data = JSON.parse(body);

    // Process the webhook
    const result = await processWhatsAppWebhook(data);

    if (result.success) {
      // Always return 200 OK to Meta to acknowledge receipt
      return NextResponse.json({ success: true }, { status: 200 });
    } else {
      console.error('[WhatsApp] Webhook processing failed:', result.error);
      // Still return 200 to avoid retries for bad data
      return NextResponse.json({ success: false }, { status: 200 });
    }
  } catch (error: any) {
    console.error('[WhatsApp] Webhook error:', error);
    // Return 200 even on error to prevent Meta from retrying
    return NextResponse.json({ error: error.message }, { status: 200 });
  }
}
