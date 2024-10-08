import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // locators
  public signInButtonLocator = '[id="signin-btn"]';
  // dynamic locators

  async getInvitationMessageLocatorByValue(message: string, whoInvitedName: string) {
    return `(//span[contains(., "${message}") and contains(., "${whoInvitedName}")])[last()]`;
  }
}
