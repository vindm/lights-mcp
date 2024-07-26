import { Page } from '@playwright/test';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }
  // locators
  
  public h1labelLocator = 'h1';
  public h2labelLocator = 'h2';
  public emailInputField = '#email';
  public passwordInputField = '#password';
  public errorMessage = 'p'

  public homeButton = '//span[text()="Home"]';
  public settingsAndMembersButton = '//span[text()="Settings & members"]';
  public newReportButton = '//div[text()="New report"]';
  public loadingSpinner = '//*[text()="Loading..." or text()="Creating..."]';
  public userMenuButton = '[data-test-id="user-menu-btn"]';
  public userMenuSignOutButton = '#check-sign-out';
  public userMenuCreateWorkspaceButton = '#check-create-workspace';
  public workspaceNameField = '#name';
  public websiteField = '#website';


  // dynamic locators
  async getUiButtonLocator(buttonName: string) {
    return `(//div//*[contains(text(),"${buttonName}")])[last()]`;
  }
}
