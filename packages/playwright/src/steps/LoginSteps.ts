import { Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { LoginPage } from '../pages/LoginPage';
import { Logger } from '../utils/logger';

export class LoginSteps extends BaseSteps {
  private loginPage: LoginPage;

  constructor(page: Page) {
    super(page);
    this.loginPage = new LoginPage(page);
  }

  // interractions

  async fillLoginForm(userName: string, userPassword: string) {
    Logger.log(`Filling login form with username: '${userName}' and password: '${userPassword}'`);
    await this.page.fill(this.loginPage.emailInputField, userName);
    await this.page.fill(this.loginPage.passwordInputField, userPassword);
  }

  // verifications
}
