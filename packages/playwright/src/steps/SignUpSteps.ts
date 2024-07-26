import { Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { SignUpPage } from '../pages/SignUpPage';

export class SignUpSteps extends BaseSteps {
  private signUpPage: SignUpPage;
  constructor(page: Page) {
    super(page);
    this.signUpPage = new SignUpPage(page);
  }

  // interractions
  async fillSignUpForm(signUpEmail: string, firstAndLastName: string, password: string) {    
    await this.page.fill(this.signUpPage.emailInputField, signUpEmail);
    await this.page.fill(this.signUpPage.firstAndLastNameField, firstAndLastName);
    await this.page.fill(this.signUpPage.passwordInputField, password);
  }

  async fillEmailVerificationCodeField(code: string) {
    await this.page.fill(this.signUpPage.enterCodeField, code);
  }

  // verifications
}
