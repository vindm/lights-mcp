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
  async fillEmailField(userEmail: string) {
    await this.page.fill(this.settingsAndMembersPage.emailInputField, userEmail);
  }

  async clickOnActionButtonForMember(memberEmail: string) {
    const memberItem = this.page.locator(
      await this.settingsAndMembersPage.getMemberItemLocatorByEmail(memberEmail)
    );
    const actionButton = memberItem.locator(this.settingsAndMembersPage.actionButtonLocator);
    await actionButton.click();
  }

  async clickOnActionButtonForWorkspace(workspaceName: string) {
    const memberItem = this.page.locator(
      await this.settingsAndMembersPage.getWorkspaceItemLocatorByName(workspaceName)
    );
    const actionButton = memberItem.locator(this.settingsAndMembersPage.actionButtonLocator);
    await actionButton.click();
  }

  // verifications

  async memberItemShouldBeDisplayed(memberEmail: string, displayed = true) {
    if (displayed) {
      await this.page.isVisible(
        await this.settingsAndMembersPage.getMemberItemLocatorByEmail(memberEmail)
      );
    } else {
      await this.page.isHidden(
        await this.settingsAndMembersPage.getMemberItemLocatorByEmail(memberEmail)
      );
    }
  }

  async memberItemShouldHaveStatus(memberEmail: string, status: string) {
    await this.page.isVisible(
      await this.settingsAndMembersPage.getMemberItemLocatorByEmail(memberEmail)
    );
    const memberItem = this.page.locator(
      await this.settingsAndMembersPage.getMemberItemLocatorByEmail(memberEmail)
    );
    const statusBar = memberItem.locator(
      await this.settingsAndMembersPage.getStatusBarByValue(status)
    );
    await statusBar.isVisible();
  }

  async workspaceItemShouldBeDisplayed(workspaceName: string, displayed = true) {
    if (displayed) {
      await this.page.isVisible(
        await this.settingsAndMembersPage.getWorkspaceItemLocatorByName(workspaceName)
      );
    } else {
      await this.page.isHidden(
        await this.settingsAndMembersPage.getWorkspaceItemLocatorByName(workspaceName)
      );
    }
  }

  async workspaceItemShouldHaveStatus(workspaceName: string, status: string) {
    await this.page.isVisible(
      await this.settingsAndMembersPage.getWorkspaceItemLocatorByName(workspaceName)
    );
    const memberItem = this.page.locator(
      await this.settingsAndMembersPage.getWorkspaceItemLocatorByName(workspaceName)
    );
    const statusBar = memberItem.locator(
      await this.settingsAndMembersPage.getStatusBarByValue(status)
    );
    await statusBar.isVisible();
  }
}
