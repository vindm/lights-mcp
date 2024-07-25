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
  public loadingSpinner = '//span[text()="Loading..."]';


  // dynamic locators
  async getUiButtonLocator(buttonName: string) {
    return `(//div//*[contains(text(),"${buttonName}")])[last()]`;
  }

  async getworkspaceDropdownButtonLocator(workspace: string) {
    return `//div[text()="${workspace}"]`;
  }

  async getworkspaceDropdownItemLocator(dropdownItem: string) {
    return `//span[text()="${dropdownItem}"]`;
  }
}
