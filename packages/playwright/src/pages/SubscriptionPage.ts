import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SubscriptionPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // locators
  public cardCvcField = '#cardCvc';
  public cardExpiryField = '#cardExpiry';
  public cardNumberField = '#cardNumber';
  public cardholderNameField = '#billingName';
  public productSummary = '[data-testid="product-summary"]';
  public productSummaryName = '[data-testid="product-summary-name"]';
  public productSummarySubDescription = '[data-testid="product-summary-subscription-description"]';
  public productSummaryTotalAmount = '[data-testid="product-summary-total-amount"]';
  public promotionCodeField = '#promotionCode';
  public trialAmount = '#OrderDetails-TrialAmount';

  // dynamic locators
  async getAppliedDiscountByName(promocodeName: string) {
    return `//div//span[text()="${promocodeName}"]`;
  }

  async getSubscriptionTypeLocatorByName(subscriptionType: string) {
    return `//div[@data-testid="active-subscription-snippet"]//h2[text()="${subscriptionType}"]`;
  }
}
