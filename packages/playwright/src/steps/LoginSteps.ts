import { Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { LoginPage } from '../pages/LoginPage';
import { config } from '../utils/config';

export class LoginSteps extends BaseSteps {
  private loginPage: LoginPage;

  constructor(page: Page) {
    super(page);
    this.loginPage = new LoginPage(page);
  }

  // interractions
  async fillLoginFormAsDefaultUser() {
    await this.page.fill(this.loginPage.emailInputField, config.devUsername);
    await this.page.fill(this.loginPage.passwordInputField, config.devPassword);
  }

  async fillLoginForm(userName:string, userPassword:string) {
    await this.page.fill(this.loginPage.emailInputField, userName);
    await this.page.fill(this.loginPage.passwordInputField, userPassword);
  }


  // verifications
}
