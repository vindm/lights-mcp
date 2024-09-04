import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SignUpPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // locators

  public firstAndLastNameFieldLocator = '#name';
  public enterCodeFieldLocator = '#code';

  // dynamic locators
}
