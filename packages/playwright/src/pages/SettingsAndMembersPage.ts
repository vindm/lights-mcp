import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SettingsAndMembersPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // locators

  // dynamic locators
  async getMemberItemLocatorByEmail(memberEmail: string) {
    return `[data-email="${memberEmail}"]`;
  }

  async getWorkspaceItemLocatorByName(workspaceName: string) {
    return `//div[@data-testid="workspaces-page"]//span[text()="${workspaceName}"]/../../../..`;
  }

  async getStatusBarByValue(status: string) {
    return `//*[text()="${status}"]`;
  }

  async getAdDataSourseRowLocatorByType(type: string) {
    return `//*[@itemid="${type}"]`;
  }
  async getAdAccountCheckboxLocatorByName(name: string) {
    return `[data-ad-account-name="${name}"] [type="checkbox"]`;
  }
  async getSelectButtonByWorkspaceName(workspaceName: string) {
    return `//span[text()="${workspaceName}"]/ancestor::div[@data-testid="workspaces-page"]//button[@data-test-id="select-workspace-btn"]`;
  }
}
