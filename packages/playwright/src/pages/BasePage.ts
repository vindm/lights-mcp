import { Page } from '@playwright/test';
import { loadingSpinnerValues } from '../utils/enum/loadingSpinnerValues';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }
  // locators

  public pageSidebarLocator = '//*[@data-test-id="page-sidebar"]';

  public loadingSpinner = `//*[text()="${loadingSpinnerValues.Loading}"
    or text()="${loadingSpinnerValues.Creating}"
    or text()="${loadingSpinnerValues.SigningIn}"
    or text()="${loadingSpinnerValues.Redirecting}"
  ]`;

  public labelLocator = 'h1, h2';
  public emailInputField = '#email';
  public passwordInputField = '#password';
  public errorMessage = 'p';

  public closeGuideButton = '[aria-label="Close guide"]';
  public homeButton = '//span[text()="Home"]';
  public settingsAndMembersButton = '//span[text()="Settings & members"]';
  public newReportButton = '//div[text()="New report"]';
  public userMenuButton = '[data-test-id="user-menu-btn"]';
  public userMenuSignOutButton = '#check-sign-out';
  public userMenuCreateWorkspaceButton = '#check-create-workspace';
  public workspaceNameField = '#name';
  public websiteField = '#website';
  public userFlowPBubbleIframe = 'iframe.userflowjs-bubble__frame';
  public enterCodeFieldLocator = '#code';


  // facebook login modal
  public facebookLoginEmailLocator = 'input#email';
  public facebookLoginPasswordLocator = 'input#pass';
  public facebookLoginButtonLocator = `//*[@id="loginbutton"]`;

  // dynamic locators
  async getUiButtonLocator(buttonName: string) {
    return `(//div//*[contains(text(),"${buttonName}")])[last()]`;
  }
}
