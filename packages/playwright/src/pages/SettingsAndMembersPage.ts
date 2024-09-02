import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SettingsAndMembersPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // locators
  public actionButtonLocator = '[data-test-id="action-btn"], [data-test-id="workspace-action-btn"]';

  // facebook login modal
  public facebookLoginEmailLocator = 'input#email';
  public facebookLoginPasswordLocator = 'input#pass';
  public facebookLoginButtonLocator = `//label[@id="loginbutton"]`;

  // dynamic locators
  async getMemberItemLocatorByEmail(memberEmail: string) {
    return `[data-email="${memberEmail}"]`;
  }

  async getWorkspaceItemLocatorByName(workspaceName: string) {
    return `//span[text()="${workspaceName}"]/../../../..`;
  }

  async getStatusBarByValue(status: string) {
    return `//*[text()="${status}"]`;
  }

  async getAdDataSourseRowLocatorByType(type: string) {
    return `//*[@itemid="${type}"]`;
  }  
  async getAdAccountCheckboxLocatorByName(name: string) {
    return `[data-ad-account-name="${name}"] [type="checkbox"]`;
  }
}
