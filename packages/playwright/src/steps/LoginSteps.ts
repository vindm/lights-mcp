import { Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { LoginPage } from '../pages/LoginPage';
import { config } from '../utils/config';
import { loadingSpinnerValues } from '../utils/enum/loadingSpinnerValues';
import { Logger } from '../utils/logger';

export class LoginSteps extends BaseSteps {
  private loginPage: LoginPage;

  constructor(page: Page) {
    super(page);
    this.loginPage = new LoginPage(page);
  }

  // interractions

  async clickOnSignInButton() {
    await this.page.click(this.loginPage.signInButtonLocator);
  }

  async fillLoginForm(userName: string, userPassword: string) {
    Logger.log(`Filling login form with username: '${userName}' and password: '${userPassword}'`);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.loginPage.emailInputField, userName);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.loginPage.passwordInputField, userPassword);
    await BaseSteps.waitForMiliseconds(300);
  }

  async fillFacebookLoginForm() {
    Logger.log(
      `Filling Facebook login form with username: '${config.facebookTestAccEmail}' and password: '${config.facebookTestAccPass}'`
    );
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

  async invitationMessageShouldBeDisplayed(
    message: string,
    whoInvitedName: string,
    displayed = true
  ) {
    Logger.log(
      `Verifying filter with text '${message} ${whoInvitedName}' should be displayed: ${displayed}`
    );
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    const locator = await this.loginPage.getInvitationMessageLocatorByValue(
      message,
      whoInvitedName
    );
    try {
      await BaseSteps.forceWaitFor(async () => (await this.page.isVisible(locator)) === displayed);
    } catch (error) {
      throw new Error(
        `${error}\n\tExpected filter with text '${message} ${whoInvitedName}' to be ${displayed ? 'visible' : 'hidden'}`
      );
    }
  }
}
