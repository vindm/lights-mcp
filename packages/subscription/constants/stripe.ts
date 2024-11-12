const STRIPE_ORG_ID = process.env.NEXT_PUBLIC_STRIPE_ORG_ID;

export const STRIPE_MANAGE_SUBSCRIPTION_URL = STRIPE_ORG_ID
  ? `https://billing.stripe.com/p/login/${STRIPE_ORG_ID}`
  : undefined;

export enum PaymentParams {
  SUCCESS = 'success',
  CANCEL = 'cancel'
}
