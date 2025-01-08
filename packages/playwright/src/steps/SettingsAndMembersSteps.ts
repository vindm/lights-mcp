import { Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { SettingsAndMembersPage } from '../pages/SettingsAndMembersPage';
import { adDataSources } from '../utils/enum/adDataSources';
import { buttons } from '../utils/enum/buttons';
import { loadingSpinnerValues } from '../utils/enum/loadingSpinnerValues';
import { messages } from '../utils/enum/messages';
import { Logger } from '../utils/logger';

export class SettingsAndMembersSteps extends BaseSteps {
  private settingsAndMembersPage: SettingsAndMembersPage;
  constructor(page: Page) {
    super(page);
    this.settingsAndMembersPage = new SettingsAndMembersPage(page);
  }

  async getSettingsAndMembersPage() {
    return this.settingsAndMembersPage;
  }

  // interractions
  async inviteUserByEmail(userEmail: string) {
    Logger.log(`Inviting user by email '${userEmail}'`);
    await BaseSteps.waitForMiliseconds(250);
    await this.waitUntilLoadingSpinnerIsDisplayed(
      loadingSpinnerValues.settingsMembersSpinner,
      false
    );
    await this.clickOnUIButton(buttons.InviteMember);
    await this.page.fill(this.settingsAndMembersPage.emailInputField, userEmail);
    await this.clickOnUIButton(buttons.Invite);
    await this.checkNotificationIsDisplayedAndCloseIt(messages.InviteSent, false);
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
    if (enhanced) {
      await actionButton.click({ force: true });
    } else {
      await actionButton.click();
    }
  }

  async clickOnButtonForWorkspace(workspaceName: string, buttonName: string, enhanced = false) {
    Logger.log(`Clicking on action button for workspace with name '${workspaceName}'`);
    await BaseSteps.waitForMiliseconds(500);
    const memberItem = this.page.locator(
      await this.settingsAndMembersPage.getWorkspaceItemLocatorByName(workspaceName)
    );
    const button = memberItem.locator(
      await this.settingsAndMembersPage.getUiButtonLocator(buttonName)
    );
    if (enhanced) {
      await button.click({ force: true });
    } else {
      await button.click();
    }
    await BaseSteps.waitForMiliseconds(500);
  }

  async clickOnSelectButton(workspaceName: string) {
    await BaseSteps.waitForMiliseconds(500);
    await this.forceClickOnXPATHLocator(
      await this.settingsAndMembersPage.getSelectButtonByWorkspaceName(workspaceName)
    );
    await BaseSteps.waitForMiliseconds(500);
  }

  // verifications
  async memberItemShouldBeDisplayed(memberEmail: string, displayed = true) {
    Logger.log(
      `Verifying member item with email '${memberEmail}' should be displayed: ${displayed}`
    );
    if (displayed) {
      const memberItemLocator = this.page.locator(
        await this.settingsAndMembersPage.getMemberItemLocatorByEmail(memberEmail)
      );
      await this.UIElementByLocatorShouldBeDisplayed(memberItemLocator);
    } else {
      const memberItemLocator = this.page.locator(
        await this.settingsAndMembersPage.getMemberItemLocatorByEmail(memberEmail)
      );
      await this.UIElementByLocatorShouldBeDisplayed(memberItemLocator, false);
    }
  }

  async memberItemShouldHaveStatus(memberEmail: string, status: string) {
    Logger.log(`Verifying member item with email '${memberEmail}' should have status '${status}'`);
    const memberLocator = this.page.locator(
      await this.settingsAndMembersPage.getMemberItemLocatorByEmail(memberEmail)
    );
    await this.UIElementByLocatorShouldBeDisplayed(memberLocator);
    const memberItem = this.page.locator(
      await this.settingsAndMembersPage.getMemberItemLocatorByEmail(memberEmail)
    );
    const statusBar = memberItem.locator(
      await this.settingsAndMembersPage.getStatusBarByValue(status)
    );
    await this.UIElementByLocatorShouldBeDisplayed(statusBar);
  }

  async workspaceItemShouldBeDisplayed(workspaceName: string, displayed = true) {
    Logger.log(
      `Verifying workspace item with name '${workspaceName}' should be displayed: ${displayed}`
    );
    if (displayed) {
      const workspaceLocator = this.page.locator(
        await this.settingsAndMembersPage.getWorkspaceItemLocatorByName(workspaceName)
      );
      await this.UIElementByLocatorShouldBeDisplayed(workspaceLocator);
    } else {
      const workspaceLocator = this.page.locator(
        await this.settingsAndMembersPage.getWorkspaceItemLocatorByName(workspaceName)
      );
      await this.UIElementByLocatorShouldBeDisplayed(workspaceLocator, false);
    }
  }

  async workspaceItemShouldHaveStatus(workspaceName: string, status: string) {
    Logger.log(
      `Verifying workspace item with name '${workspaceName}' should have status '${status}'`
    );
    await BaseSteps.waitForMiliseconds(200);
    const workspaceLocator = this.page.locator(
      await this.settingsAndMembersPage.getWorkspaceItemLocatorByName(workspaceName)
    );
    await this.UIElementByLocatorShouldBeDisplayed(workspaceLocator);
    const memberItem = this.page.locator(
      await this.settingsAndMembersPage.getWorkspaceItemLocatorByName(workspaceName)
    );
    const statusBar = memberItem.locator(
      await this.settingsAndMembersPage.getStatusBarByValue(status)
    );
    await this.UIElementByLocatorShouldBeDisplayed(statusBar);
  }

  async addFacebookAdAccount(userName: string, userPassword: string, shouldAddAccount: boolean) {
    const newPage = await this.clickOnButtonForAdDataSource(adDataSources.Meta, buttons.AddAccount);
    Logger.log(
      `Filling Facebook login form with username: '${userName}' and password: '${userPassword}'`
    );
    // Wait for the new page to load
    await newPage.waitForLoadState();
    await BaseSteps.waitForMiliseconds(3000);

    // we are unable to login to facebook from our previewURL so we need this workaround:
    // - from previewURL we just check that we are able to open facebook login page
    // - then we open login to facebook from prodURL
    // - from previewURL check that add account successfully added

    if (!shouldAddAccount) {
      // this if statement we need for debugging purposes
      // (when test is running locally and previewURL===prodUrl, AllowAllCookies button is not displayed)
      if (process.env.CI) {
        await this.clickOnUIElement(buttons.AllowAllCookies, newPage);
      }
    } else {
      const allowCookiesButton = newPage.locator(
        await this.basePage.getUiElementLocator(buttons.AllowAllCookies)
      );
      if (await allowCookiesButton.isVisible()) {
        await this.clickOnUIElement(buttons.AllowAllCookies, newPage);
      }
      // Fill the form in the new window
      await newPage.fill(this.settingsAndMembersPage.facebookLoginEmailLocator, userName);
      await newPage.fill(this.settingsAndMembersPage.facebookLoginPasswordLocator, userPassword);
      await BaseSteps.waitForMiliseconds(3000);
      await this.submitFacebookLoginForm(newPage);
      const OkButton = newPage.locator(await this.basePage.getUiElementLocator(buttons.OK));
      await BaseSteps.waitForMiliseconds(1000);
      if (await OkButton.isVisible()) {
        await this.clickOnUIElement(buttons.OK, newPage);
      }
      await this.clickOnUIElement(buttons.ContinueAsSuperadsTestUser, newPage);
    }
    if (newPage) {
      await newPage.close();
    }
  }

  async clickOnButtonForAdDataSource(adDataSource: string, button: string) {
    Logger.log(`Click on ${button} for ${adDataSource} ad data source row`);
    const buttonLocator = `${await this.settingsAndMembersPage.getAdDataSourseRowLocatorByType(adDataSource)}//div//*[contains(text(),"${button}")]`;
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      await this.forceClickOnXPATHLocator(buttonLocator)
    ]);
    await newPage.waitForLoadState();
    // Allow all cookies for the new page
    const cookies = await this.page.context().cookies();
    await newPage.context().addCookies(cookies);
    return newPage;
  }

  async submitFacebookLoginForm(newPage = this.page) {
    Logger.log(`Submit Facebook login form`);
    await newPage.locator(this.settingsAndMembersPage.facebookLoginButtonLocator).click();
  }
}
