import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SettingsAndMembersPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // locators
  public memberItemActionButtonLocator = '(//button[@type="button"])[last()]';
  
  
  // dynamic locators
  async getMemberItemLocatorByEmail(memberEmail: string) {
    return `[data-email="${memberEmail}"]`;
  }

  async getMemberItemStatusBarByValue(status: string) {
    return `//div[text()="${status}"]`;
  }
}

