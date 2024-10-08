import { strict } from 'assert';
import { ElementHandle, Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { ReportsPage } from '../pages/ReportsPage';
import { config } from '../utils/config';
import { addFilterConditions } from '../utils/enum/addFilterConditions';
import { addFilterType } from '../utils/enum/addFilterType';
import { buttons } from '../utils/enum/buttons';
import { labels } from '../utils/enum/labels';
import { loadingSpinnerValues } from '../utils/enum/loadingSpinnerValues';
import { messages } from '../utils/enum/messages';
import { Logger } from '../utils/logger';

export class ReportsSteps extends BaseSteps {
  private reportsPage: ReportsPage;

  constructor(page: Page) {
    super(page);
    this.reportsPage = new ReportsPage(page);
  }

  // interractions

  async createBoard(boardName: string, boardDescription: string, boardsArray?: string[]) {
    Logger.log(`Creating board with name '${boardName}' and description '${boardDescription}'`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.click(this.reportsPage.createBoardButtonLocator);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.click(this.reportsPage.createBoardGlobally);
    await BaseSteps.waitForMiliseconds(300);
    await this.itemShouldBeDisplayedInTable(labels.Untitled);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.reportsPage.report_board_NameInputFieldLocator, boardName);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(
      this.reportsPage.report_board_DescriptionInputFieldLocator,
      boardDescription
    );
    await BaseSteps.waitForMiliseconds(300);
    await this.expandBoard(boardName);
    if (boardsArray) {
      boardsArray.push(boardName);
    }
    return boardsArray ? boardsArray : [];
  }

  async expandBoard(boardName: string) {
    Logger.log(`Expand board with name '${boardName}'`);
    const boardInTable = this.page.locator(
      await this.reportsPage.getReport_Board_InTableLocatorByName(boardName)
    );
    await boardInTable.click();
    await BaseSteps.waitForMiliseconds(2000);
    await boardInTable.locator(this.reportsPage.expandBoardButtonLocator).click();
    await BaseSteps.waitForMiliseconds(2000);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
  }

  async createReportInBoard(boardName: string, reportName: string, reportDescription: string) {
    Logger.log(
      `Create report with name '${reportName}' and description '${reportDescription}' to the board ${boardName}`
    );

    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    const boardInTable = this.page.locator(
      await this.reportsPage.getReport_Board_InTableLocatorByName(boardName)
    );
    await boardInTable.hover();
    await boardInTable.click();
    const actionButtonForItemInTable = boardInTable.locator(
      this.reportsPage.createBoardReportbuttonLocator
    );
    await actionButtonForItemInTable.hover();
    await actionButtonForItemInTable.click({ force: true });
    await this.page.click(this.reportsPage.createReportbuttonLocator);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.reportsPage.report_board_NameInputFieldLocator, reportName);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(
      this.reportsPage.report_board_DescriptionInputFieldLocator,
      reportDescription
    );
    await BaseSteps.waitForMiliseconds(300);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
  }

  async getPublishedReportUrl(): Promise<string> {
    Logger.log('Getting the published report URL');
    const attributeValue = await this.page
      .locator(this.reportsPage.publishedReportURLLocator)
      .getAttribute('value');

    if (attributeValue) {
      const baseUrl = 'https://localhost:3000/';

      const replacedUrl = attributeValue.startsWith(baseUrl)
        ? attributeValue.replace(baseUrl, config.previewURL)
        : attributeValue;
      return replacedUrl.startsWith('https://') ? replacedUrl : `https://${replacedUrl}`;
    } else {
      throw new Error('Failed to get the published report URL.');
    }
  }

  async deleteBoard(reportName: string) {
    Logger.log(`Deleting board with name '${reportName}'`);
    await this.deleteItemInSidebar(reportName);
  }

  async deleteReport(reportName: string) {
    Logger.log(`Deleting report with name '${reportName}'`);
    await this.deleteItemInSidebar(reportName);
  }

  async deleteItemInSidebar(itemName: string) {
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    const itemInTable = this.page.locator(
      await this.reportsPage.getReport_Board_InTableLocatorByName(itemName)
    );
    await itemInTable.hover();
    await BaseSteps.waitForMiliseconds(2000);
    await itemInTable.click();
    await BaseSteps.waitForMiliseconds(2000);
    const actionButtonForItemInTable = itemInTable.locator(
      this.reportsPage.boardActionButtonLocator
    );
    await actionButtonForItemInTable.click();
    await BaseSteps.waitForMiliseconds(2000);
    await this.clickOnUIButton(buttons.Delete);
    await BaseSteps.waitForMiliseconds(2000);
    await this.clickOnUIButton(buttons.Delete);
    await itemInTable.waitFor({ state: 'hidden', timeout: config.defaultActionTimeout });
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
  }

  async addFilter(filterType: string, filterCondition: string, filterValue: string) {
    Logger.log(
      `Adding filter with type '${filterType}', condition '${filterCondition}', and value '${filterValue}'`
    );
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    await BaseSteps.waitForMiliseconds(300);
    await this.clickOnUIButton(buttons.AddFilter);
    await BaseSteps.waitForMiliseconds(300);
    if (filterType !== addFilterType.Default) {
      const filterTypeLocator = await this.reportsPage.getDropdownItemLocatorByName(filterType);
      await this.page.locator(this.reportsPage.selectFilterTypeLocator).hover();
      await this.page.locator(this.reportsPage.selectFilterTypeLocator).click();
      await BaseSteps.waitForMiliseconds(300);
      await this.forceClickOnXPATHLocator(filterTypeLocator);
      await BaseSteps.waitForMiliseconds(300);
    }
    if (filterCondition !== addFilterConditions.Default) {
      const filterConditionLocator =
        await this.reportsPage.getDropdownItemLocatorByName(filterCondition);
      await this.page.locator(this.reportsPage.selectFilterConditionDroprownLocator).hover();
      await this.page.locator(this.reportsPage.selectFilterConditionDroprownLocator).click();
      await BaseSteps.waitForMiliseconds(300);
      await this.forceClickOnXPATHLocator(filterConditionLocator);
      await BaseSteps.waitForMiliseconds(300);
    }
    await BaseSteps.waitForMiliseconds(300);
    await this.clickOnUIButton(buttons.SelectValue);
    await BaseSteps.waitForMiliseconds(2000);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.statusSpinner, false);
    await this.page.fill(this.reportsPage.addFilterSearchInputLocator, filterValue);
    await BaseSteps.waitForMiliseconds(2000);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.statusSpinner, false);
    const filterValueLocator =
      await this.reportsPage.getAddFilterValueDropdownOptionLocator(filterValue);
    await this.forceClickOnXPATHLocator(filterValueLocator);
    await BaseSteps.waitForMiliseconds(1000);
    await this.clickOnUIButton(buttons.Apply);
    await BaseSteps.waitForMiliseconds(300);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
  }

  async deleteFilter(filterType: string, filterCondition: string, filterValue: string) {
    Logger.log(
      `Deleting filter with type '${filterType}', condition '${filterCondition}', and value '${filterValue}'`
    );
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    await BaseSteps.waitForMiliseconds(300);
    const deleteButtonLocator = await this.reportsPage.getDeleteFilterButtonLocatorByValue(
      filterType,
      filterCondition,
      filterValue
    );
    await this.forceClickOnXPATHLocator(deleteButtonLocator);
    await BaseSteps.waitForMiliseconds(300);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
  }

  async selectAdAccount(accountName: string) {
    Logger.log(`Selecting ad account '${accountName}'`);
    const dropdownLocator = this.reportsPage.selectAdAccountDropdownLocator;
    const accountItemLocator = await this.reportsPage.getDropdownItemLocatorByName(accountName);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.locator(dropdownLocator).hover();
    await this.page.locator(dropdownLocator).click();
    await BaseSteps.waitForMiliseconds(300);
    await this.forceClickOnXPATHLocator(accountItemLocator);
    await BaseSteps.waitForMiliseconds(300);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
  }

  async SwitchReportToPublicAndReturnLink(): Promise<string> {
    Logger.log(`Switch active report to public`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    await this.UIElementShouldBeDisplayed(buttons.Unpublished);
    await this.clickOnUIButtonByStringLocator(buttons.UnpublishedLocator);
    await this.clickOnUIButton(buttons.PublishReport);
    await BaseSteps.waitForMiliseconds(1000);
    await this.UIElementShouldBeDisplayed(buttons.Published);
    await this.UIElementShouldBeDisplayed(buttons.UnpublishReport);
    const urlLocator = this.page.locator(this.reportsPage.publishedReportURLLocator);
    await this.UIElementByLocatorShouldBeDisplayed(urlLocator);
    await BaseSteps.waitForMiliseconds(1000);
    await urlLocator.click();
    await BaseSteps.waitForMiliseconds(300);
    await this.forceClickOnXPATHLocator(
      await this.reportsPage.getUiButtonLocator(buttons.Published)
    );
    const copiedLink = await this.page.evaluate(() => navigator.clipboard.readText());
    Logger.log(`Copied link: ${copiedLink}`);
    return copiedLink;
  }

  async SwitchReportToPrivateAndReturnLink() {
    Logger.log(`Switch active report to private`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    await this.UIElementShouldBeDisplayed(buttons.Published);
    await this.clickOnUIButtonByStringLocator(buttons.PublishedLocator);
    await this.clickOnUIButton(buttons.UnpublishReport);
    await this.UIElementShouldBeDisplayed(buttons.Unpublished);
    await this.UIElementShouldBeDisplayed(buttons.PublishReport);
  }

  async selectDateRange(startDate: string, endDate: string) {
    Logger.log(`Selecting date range from '${startDate}' to '${startDate}'endDate`);
    let shouldScroll = true;
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    const dropdownLocator = this.reportsPage.datepickerDropdownLocator;
    await BaseSteps.waitForMiliseconds(300);
    await this.page.locator(dropdownLocator).hover();
    await this.page.locator(dropdownLocator).click();
    await BaseSteps.waitForMiliseconds(300);

    while (shouldScroll) {
      if (
        await this.page
          .locator(await this.reportsPage.getDayOnDatepickerByDate(startDate))
          .isHidden()
      ) {
        await this.page.click(this.reportsPage.datepickerPreviousButtonLocator);
        await BaseSteps.waitForMiliseconds(300);
      } else {
        shouldScroll = false;
      }
    }
    await this.page.click(await this.reportsPage.getDayOnDatepickerByDate(startDate));
    await BaseSteps.waitForMiliseconds(300);
    await this.page.click(await this.reportsPage.getDayOnDatepickerByDate(endDate));
    await BaseSteps.waitForMiliseconds(300);
  }

  async reportNameInputFieldShouldBeDisplayed(displayed = true) {
    Logger.log(`Checking if report name input field should be displayed: ${displayed}`);
    try {
      await BaseSteps.forceWaitFor(
        async () =>
          (await this.page.isVisible(this.reportsPage.report_board_NameInputFieldLocator)) ===
          displayed
      );
    } catch (error) {
      throw new Error(
        `${error}\n\tExpected report name input field to be ${displayed ? 'visible' : 'hidden'}`
      );
    }
  }

  async itemShouldBeDisplayedInTable(reportName: string, displayed = true) {
    Logger.log(
      `Checking if item with name '${reportName}' should be displayed in table: ${displayed}`
    );
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    try {
      await BaseSteps.forceWaitFor(
        async () =>
          (await this.page.isVisible(
            await this.reportsPage.getReport_Board_InTableLocatorByName(reportName)
          )) === displayed
      );
    } catch (error) {
      throw new Error(
        `${error}\n\tExpected item with name '${reportName}' to be ${displayed ? 'visible' : 'hidden'}`
      );
    }
  }

  async checkIfBoardIsDisplayedInTable(boardName: string, displayed = true) {
    Logger.log(
      `Checking if board with name '${boardName}' should be displayed in table: ${displayed}`
    );
    return this.checkIfItemIsDisplayedInTable(boardName, displayed);
  }

  async checkIfReportIsDisplayedInTable(reportName: string, displayed = true) {
    Logger.log(
      `Checking if report with name '${reportName}' should be displayed in table: ${displayed}`
    );
    return this.checkIfItemIsDisplayedInTable(reportName, displayed);
  }

  async checkIfItemIsDisplayedInTable(reportName: string, displayed = true) {
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    let isVisible = false;
    try {
      await BaseSteps.forceWaitFor(async () => {
        isVisible =
          (await this.page.isVisible(
            await this.reportsPage.getReport_Board_InTableLocatorByName(reportName)
          )) === displayed;
        return isVisible;
      });
    } catch (error) {
      Logger.log(`${error}`);
    }
    return isVisible;
  }

  async selectAddAccountDropdownShouldHaveValue(accountName: string) {
    Logger.log(`Checking if add account dropdown should have value '${accountName}'`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    const locator = this.reportsPage.selectAdAccountDropdownLocator;
    try {
      await BaseSteps.forceWaitFor(
        async () => (await this.page.textContent(locator)) === accountName
      );
    } catch (error) {
      throw new Error(`${error}\n\tExpected account name '${accountName}' not found in dropdown`);
    }
  }

  async filterShouldBeDisplayed(
    filterType: string,
    filterCondition: string,
    filterValue: string,
    displayed = true
  ) {
    Logger.log(
      `Verifying filter with text '${filterType} ${filterCondition} ${filterValue}' should be displayed: ${displayed}`
    );
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    const locator = await this.reportsPage.getFilterLocatorByValue(
      filterType,
      filterCondition,
      filterValue
    );
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    try {
      await BaseSteps.forceWaitFor(async () => (await this.page.isVisible(locator)) === displayed);
    } catch (error) {
      throw new Error(
        `${error}\n\tExpected filter with text '${filterType} ${filterCondition} ${filterValue}' to be ${displayed ? 'visible' : 'hidden'}`
      );
    }
  }

  async verifyPipesCount(elements: object) {
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    for (const [pipeName, expectedCount] of Object.entries(elements)) {
      Logger.log(`Verifying count for pipes '${pipeName}' with expected count: ${expectedCount}`);
      try {
        await this.waitForElementCount(
          await this.reportsPage.getReportPipeLocatorByName(pipeName),
          expectedCount
        );
      } catch (error) {
        Logger.log(`Verification failed for pipe '${pipeName}': ${error}`);
        throw error;
      }
    }
  }
}
