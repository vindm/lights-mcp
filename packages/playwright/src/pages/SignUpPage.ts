import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SignUpPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // locators

  public firstAndLastNameField = '#name';
  public enterCodeField = '#code';
  
  // dynamic locators
}

