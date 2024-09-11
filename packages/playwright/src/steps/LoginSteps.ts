import { Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { LoginPage } from '../pages/LoginPage';
import { Logger } from '../utils/logger';
import { loadingSpinnerValues } from '../utils/enum/loadingSpinnerValues';
import { config } from '../utils/config';

export class LoginSteps extends BaseSteps {
  private loginPage: LoginPage;

  constructor(page: Page) {
    super(page);
    this.loginPage = new LoginPage(page);
  }

  // interractions

  async fillLoginForm(userName: string, userPassword: string) {
    Logger.log(`Filling login form with username: '${userName}' and password: '${userPassword}'`);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.loginPage.emailInputField, userName);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.loginPage.passwordInputField, userPassword);
    await BaseSteps.waitForMiliseconds(300);
  }

  async fillFacebookLoginForm() {
    Logger.log(`Filling Facebook login form with username: '${config.facebookTestAccEmail}' and password: '${config.facebookTestAccPass}'`);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.loginPage.facebookLoginEmailLocator, config.facebookTestAccEmail);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.loginPage.facebookLoginPasswordLocator, config.facebookTestAccPass);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.click(this.loginPage.facebookLoginButtonLocator);
  }

  async fillEmailFieldForResetPasswordFlow(userEmail: string) {
    Logger.log(`Filling email field for reset password flow with value: '${userEmail}'`);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.loginPage.emailInputField, userEmail);
    await BaseSteps.waitForMiliseconds(300);
  }

  async fillCodeAndNewPasswordForResetPasswordFlow(code: string, userPassword: string) {
    Logger.log(`Filling login form with username: '${code}' and password: '${userPassword}'`);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.loginPage.enterCodeFieldLocator, code);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.loginPage.passwordInputField, userPassword);
    await BaseSteps.waitForMiliseconds(300);
  }

  // verifications

  async invitationMessageShouldBeDisplayed(message: string, whoInvitedName: string, displayed = true) {
    Logger.log(`Verifying filter with text '${message} ${whoInvitedName}' should be displayed: ${displayed}`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    const timeout = config.defaultActionTimeout;
    const delay = 500;
    const locator = await this.loginPage.getInvitationMessageLocatorByValue(message, whoInvitedName);

    for (let timeWaited = 0; timeWaited < timeout; timeWaited += delay) {
      const isVisible = await this.page.isVisible(locator);

      if (isVisible === displayed) {
        return;
      }
      await new Promise(resolve => setTimeout(resolve, delay));
    }
    throw new Error(`Expected filter with text '${message} ${whoInvitedName}' to be ${displayed ? 'visible' : 'hidden'} within ${timeout / 1000} seconds`);
  }
}
