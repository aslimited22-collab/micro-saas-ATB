import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-02-25.clover',
})

export function getStripeCustomerPortalUrl() {
  return `${process.env.NEXT_PUBLIC_APP_URL}/api/stripe/portal`
}

export function getStripeCheckoutUrl() {
  return `${process.env.NEXT_PUBLIC_APP_URL}/api/stripe/checkout`
}
