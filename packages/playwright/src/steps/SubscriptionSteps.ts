import { Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { SubscriptionPage } from '../pages/SubscriptionPage';
import { config } from '../utils/config';
import { buttons } from '../utils/enum/buttons';
import { labels } from '../utils/enum/labels';
import { Logger } from '../utils/logger';

export class SubscriptionSteps extends BaseSteps {
  private subscriptionPage: SubscriptionPage;

  constructor(page: Page) {
    super(page);
    this.subscriptionPage = new SubscriptionPage(page);
  }

  async productSummaryShouldBeDisplayed() {
    Logger.log('Product summary information should be displayed');
    await BaseSteps.waitForMiliseconds(300);
    await this.UIElementByLocatorShouldBeDisplayed(
      this.page.locator(this.subscriptionPage.productSummaryName)
    );
    await this.UIElementByLocatorShouldBeDisplayed(
      this.page.locator(this.subscriptionPage.productSummarySubDescription)
    );
    await this.UIElementByLocatorShouldBeDisplayed(
      this.page.locator(this.subscriptionPage.productSummaryTotalAmount)
    );
  }

  async checkIfSubscriptionIsActive(subscriptionName: string, displayed = true) {
    const subscriptionType = this.page.locator(
      await this.subscriptionPage.getSubscriptionTypeLocatorByName(subscriptionName)
    );
    await this.UIElementByLocatorShouldBeDisplayed(subscriptionType, displayed);
    await this.UIElementShouldBeDisplayed(labels.ManageSubscription, displayed);
    await this.UIElementShouldBeDisplayed(labels.SeeInvoices, displayed);
  }

  //todo: uncomment when payment test will be needed
  // async fillPromotionCodeField(promocodeName: string = config.promocode) {
  //   Logger.log(`Promocode ${promocodeName} should be applied`);
  //   await BaseSteps.waitForMiliseconds(300);
  //   await this.page.click(this.subscriptionPage.promotionCodeField);
  //   await BaseSteps.waitForMiliseconds(300);
  //   await this.page.fill(this.subscriptionPage.promotionCodeField, promocodeName);
  //   await BaseSteps.waitForMiliseconds(5000);
  //   await this.clickOnUIButton(buttons.Apply);
  //   await BaseSteps.waitForMiliseconds(300);
  // }

  // async fillCardPaymentDetails() {
  //   Logger.log('Fill all fields for Card payment method');
  //   await BaseSteps.waitForMiliseconds(300);
  //   await this.page.fill(this.subscriptionPage.cardNumberField, config.cardNumber);
  //   await BaseSteps.waitForMiliseconds(300);
  //   await this.page.fill(this.subscriptionPage.cardExpiryField, config.cardExpireDate);
  //   await BaseSteps.waitForMiliseconds(300);
  //   await this.page.fill(this.subscriptionPage.cardCvcField, config.cardCvv);
  //   await BaseSteps.waitForMiliseconds(300);
  //   await this.page.fill(this.subscriptionPage.cardholderNameField, config.cardholderName);
  // }

  // async checkIfCheckoutUrl(): Promise<boolean> {
  //   Logger.log(`Checking if current url is Stripe checkout url`);
  //   const currentUrl = this.page.url();
  //   Logger.log(`\tCurrent URL: ${currentUrl}`);
  //   if (currentUrl.startsWith(config.stripeCheckoutUrl)) {
  //     return true;
  //   } else {
  //     return false;
  //   }
  // }
}
