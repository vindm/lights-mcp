import { Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { SignUpPage } from '../pages/SignUpPage';
import { Logger } from '../utils/logger';

export class SignUpSteps extends BaseSteps {
  protected signUpPage: SignUpPage;
  constructor(page: Page) {
    super(page);
    this.signUpPage = new SignUpPage(page);
  }

  // interractions
  async fillSignUpForm(signUpEmail: string, firstAndLastName: string, password: string) {
    Logger.log(
      `Filling sign up form with email: '${signUpEmail}', name: '${firstAndLastName}', and password: '${password}'`
    );
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.signUpPage.emailInputField, signUpEmail);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.signUpPage.firstAndLastNameFieldLocator, firstAndLastName);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.signUpPage.passwordInputField, password);
  }

  async fillEmailVerificationCodeField(code: string) {
    Logger.log(`Filling email verification code field with code: '${code}'`);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.signUpPage.enterCodeFieldLocator, code);
    await BaseSteps.waitForMiliseconds(300);
  }

  // verifications
}
