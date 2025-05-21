import { config } from '#/src/config';

const STRIPE_ORG_ID = config.stripeOrgId;

export const STRIPE_MANAGE_SUBSCRIPTION_URL = STRIPE_ORG_ID
  ? `https://billing.stripe.com/p/login/${STRIPE_ORG_ID}`
  : undefined;

export enum PaymentParams {
  SUCCESS = 'success',
  CANCEL = 'cancel'
}
