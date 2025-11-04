import { Page } from '@playwright/test';
import { config } from '../utils/config';
import { labels } from '../utils/enum/labels';
import { loadingSpinnerValues } from '../utils/enum/loadingSpinnerValues';
import { Logger } from '../utils/logger';

export class BasePage {
  public actionButtonLocator =
    '[data-test-id="action-btn"], [data-test-id="workspace-action-btn"], [data-testid="cd-action-btn"]';
  public pageSidebarLocator = '[data-test-id="page-sidebar"]';

  // locators
  public loadingSpinner = `//*[text()="${loadingSpinnerValues.Loading}"
    or text()="${loadingSpinnerValues.Creating}"
    or text()="${loadingSpinnerValues.SigningIn}"
    or text()="${loadingSpinnerValues.Redirecting}"
  ]`;
  public labelLocator = 'h1, h2';
  public labelOnModalLocator = '(//section//h1 | //section//h2)[last()]';
  public emailInputField = '#email';
  public passwordInputField = '#password';
  public errorMessage = 'p';
  public closeGuideButton = '[aria-label="Close guide"]';
  public homeButton = '//span[text()="Home"]';
  public settingsAndMembersButton = '//span[text()="Settings"]';
  public newReportButton = '//div[text()="New report"]';
  public userMenuButton = this.pageSidebarLocator + ' ' + '[data-test-id="user-menu-btn"]';
  public userMenuSignOutButton = '#check-sign-out';
  public userMenuCreateWorkspaceButton = '#check-create-workspace';
  public workspaceNameField = '#name';
  public websiteField = '#website';
  public userFlowPBubbleIframe = 'iframe.userflowjs-bubble__frame';
  public enterCodeFieldLocator = '#code';
  public selectAdAccountDropdownLocator = '[data-testid="select-ad-account-dropdown"]';
  public selectFilterTypeLocator = '[data-testid="select-filter-type-dropdown"]';
  public selectFilterConditionDroprownLocator = '[data-testid="select-filter-condition-dropdown"]';
  public filterValueInputFieldLocator = '[data-testid="select-filter-value-dropdown"]';
  public selectVizualizationDropdownLocator = '[data-testid="change-chart-style-button"]';
  public applyFilterValueButtonLocator = '[data-testid="select-apply-button"]';
  // facebook login modal
  public facebookLoginEmailLocator = 'input#email';
  public facebookLoginPasswordLocator = 'input#pass';
  public facebookLoginButtonLocator = `//*[@id="loginbutton"]`;
  public notificationLocator = `div.Toastify__toast-container`;
  public closeNotificationButtonLocator = `button.Toastify__close-button`;
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // dynamic locators
  async getUiButtonLocator(buttonName: string): Promise<string> {
    // Define both locators
    const firstLocator = `(//div//*[text()="${buttonName}"]/ancestor::button)[last()]`;
    const secondLocator = `(//button[text()="${buttonName}"])[last()]`;

    try {
      await Promise.race([
        this.page.waitForSelector(firstLocator, {
          timeout: config.defaultNavigationTimeout,
          state: 'visible'
        }),
        this.page.waitForSelector(secondLocator, {
          timeout: config.defaultNavigationTimeout,
          state: 'visible'
        })
      ]);

      // Only one will be visible — check and return the one that is
      if (await this.page.$(firstLocator)) {
        Logger.log(`Button locator resolved to: ${firstLocator}`);
        return firstLocator;
      } else if (await this.page.$(secondLocator)) {
        Logger.log(`Button locator resolved to: ${secondLocator}`);
        return secondLocator;
      }
    } catch (error) {
      Logger.log(`Unable to find button with locator "${buttonName}"`);
    }
    throw new Error(`Neither button locator for "${buttonName}" became visible within timeout`);
  }

  async selectVizualizationModeLocator(modeName: string) {
    return `//span[text()="${modeName}"]/ancestor::div[@data-key="${modeName.toUpperCase()}"]`;
  }

  async selectAdAccountCheckboxLocator(categoryName: string, adAccount: string) {
    return `//span[text()="${categoryName}"]/ancestor::section[@role="group"]//span[text()="${adAccount}"]/ancestor::div[@role="menuitemradio"]`;
  }

  async getUiElementLocator(elementText: string) {
    return `(//div//*[contains(text(),"${elementText}")])[last()]`;
  }

  async getDropdownItemLocatorByName(itemName: string) {
    return `//span[text()="${itemName}"]/ancestor::div[@role="menuitemradio"]`;
  }

  async getToggleElementLocatorByName(itemName: string) {
    return `//span[text()="${itemName}"]/ancestor::label`;
  }

  async getModalLocatorByLabelName(labelName: string) {
    switch (labelName) {
      case labels.DataSources:
        return `//div[@data-testid="datasources-page"]`;
      case labels.CustomDimensions:
        return `//div[@data-testid="custom-dimensions-page"]`;
      case labels.SuperAdsPlans:
        return `//div[@data-testid="upgrade-page"]`;
      case labels.Subscription:
        return `//div[@data-testid="subscription-page"]`;
      case labels.Profile:
        return `//div[@data-testid="profile-page"]`;
      case labels.Workspaces:
        return `//div[@data-testid="workspaces-page"]`;
      default:
        return `//div[@data-testid="workspace-members-page"]`;
    }
  }
}
