import { Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { SettingsAndMembersPage } from '../pages/SettingsAndMembersPage';

export class SettingsAndMembersSteps extends BaseSteps {
  private settingsAndMembersPage: SettingsAndMembersPage;
  constructor(page: Page) {
    super(page);
    this.settingsAndMembersPage = new SettingsAndMembersPage(page);
  }

  // interractions
  async fillEmailField(userEmail:string) {
    await this.page.fill(this.settingsAndMembersPage.emailInputField, userEmail);
  }

  // verifications
}
