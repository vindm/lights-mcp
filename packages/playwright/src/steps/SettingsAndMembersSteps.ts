import { Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { SettingsAndMembersPage } from '../pages/SettingsAndMembersPage';
import { Logger } from '../utils/logger';
import { buttons } from '../utils/enum/buttons';

export class SettingsAndMembersSteps extends BaseSteps {
  private settingsAndMembersPage: SettingsAndMembersPage;
  constructor(page: Page) {
    super(page);
    this.settingsAndMembersPage = new SettingsAndMembersPage(page);
  }

  // interractions
  async fillEmailField(userEmail: string) {
    Logger.log(`Filling email field with '${userEmail}'`);
    await this.page.fill(this.settingsAndMembersPage.emailInputField, userEmail);
  }

  async clickOnActionButtonForMember(memberEmail: string) {
    Logger.log(`Clicking on action button for member with email '${memberEmail}'`);
    const memberItem = this.page.locator(
      await this.settingsAndMembersPage.getMemberItemLocatorByEmail(memberEmail)
    );
    const actionButton = memberItem.locator(this.settingsAndMembersPage.actionButtonLocator);
    await actionButton.click();
  }

  async clickOnActionButtonForWorkspace(workspaceName: string, enhanced = false) {
    Logger.log(`Clicking on action button for workspace with name '${workspaceName}'`);
    const memberItem = this.page.locator(
      await this.settingsAndMembersPage.getWorkspaceItemLocatorByName(workspaceName)
    );
    const actionButton = memberItem.locator(this.settingsAndMembersPage.actionButtonLocator);
    if (enhanced){
      await this.enhancedClick(actionButton);
    }
    else{
      await actionButton.click();
    }
  }

  async clickOnButtonForWorkspace(workspaceName: string, buttonName: string) {
    Logger.log(`Clicking on action button for workspace with name '${workspaceName}'`);
    const memberItem = this.page.locator(
      await this.settingsAndMembersPage.getWorkspaceItemLocatorByName(workspaceName)
    );
    const button = memberItem.locator(await this.settingsAndMembersPage.getUiButtonLocator(buttonName));
    await button.click();
  }

  // verifications
  async memberItemShouldBeDisplayed(memberEmail: string, displayed = true) {
    Logger.log(`Verifying member item with email '${memberEmail}' should be displayed: ${displayed}`);

    if (displayed) {
      await this.UIElementByLocatorShouldBeDisplayed(
        this.page.locator(
          await this.settingsAndMembersPage.getMemberItemLocatorByEmail(memberEmail)
        )
      );   
    } else {
      await this.UIElementByLocatorShouldBeDisplayed(
        this.page.locator(
          await this.settingsAndMembersPage.getMemberItemLocatorByEmail(memberEmail)
        ), 
      false);   
    }
  }

  async memberItemShouldHaveStatus(memberEmail: string, status: string) {
    Logger.log(`Verifying member item with email '${memberEmail}' should have status '${status}'`);
    await this.UIElementByLocatorShouldBeDisplayed(
      this.page.locator(
        await this.settingsAndMembersPage.getMemberItemLocatorByEmail(memberEmail)
      )
    );   
    const memberItem = this.page.locator(
      await this.settingsAndMembersPage.getMemberItemLocatorByEmail(memberEmail)
    );
    const statusBar = memberItem.locator(
      await this.settingsAndMembersPage.getStatusBarByValue(status)
    );
    await this.UIElementByLocatorShouldBeDisplayed(statusBar);
  }

  async workspaceItemShouldBeDisplayed(workspaceName: string, displayed = true) {
    Logger.log(`Verifying workspace item with name '${workspaceName}' should be displayed: ${displayed}`);
    if (displayed) {
      await this.UIElementByLocatorShouldBeDisplayed(
        this.page.locator(await this.settingsAndMembersPage.getWorkspaceItemLocatorByName(workspaceName)
      )
    );   
    } else {
      await this.UIElementByLocatorShouldBeDisplayed(
        this.page.locator(await this.settingsAndMembersPage.getWorkspaceItemLocatorByName(workspaceName)
      ), 
    false);   
    }
  }

  async workspaceItemShouldHaveStatus(workspaceName: string, status: string) {
    Logger.log(`Verifying workspace item with name '${workspaceName}' should have status '${status}'`);
    await this.UIElementByLocatorShouldBeDisplayed(
      this.page.locator(
        await this.settingsAndMembersPage.getWorkspaceItemLocatorByName(workspaceName)
      )
    );   
    const memberItem = this.page.locator(
      await this.settingsAndMembersPage.getWorkspaceItemLocatorByName(workspaceName)
    );
    const statusBar = memberItem.locator(
      await this.settingsAndMembersPage.getStatusBarByValue(status)
    );
    await this.UIElementByLocatorShouldBeDisplayed(statusBar);
  }
}
