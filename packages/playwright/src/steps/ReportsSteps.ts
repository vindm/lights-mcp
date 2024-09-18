import { ElementHandle, expect, Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { ReportsPage } from '../pages/ReportsPage';
import { config } from '../utils/config';
import { buttons } from '../utils/enum/buttons';
import { addFilterConditions } from '../utils/enum/addFilterConditions';
import { addFilterType } from '../utils/enum/addFilterType';
import { Logger } from '../utils/logger';
import { loadingSpinnerValues } from '../utils/enum/loadingSpinnerValues';
import { messages } from '../utils/enum/messages';

export class ReportsSteps extends BaseSteps {
  private reportsPage: ReportsPage;

  constructor(page: Page) {
    super(page);
    this.reportsPage = new ReportsPage(page);
  }

  // interractions

  async editReportNameAndDescription(newName: string, newDescription: string, reportsArray: string[]) {
    Logger.log(`Editing report name to '${newName}' and description to '${newDescription}'`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.reportsPage.reportNameInputFieldLocator, newName);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.reportsPage.reportDescriptionInputFieldLocator, newDescription);
    await BaseSteps.waitForMiliseconds(300);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    return reportsArray.push(newName);
  }

  async getPublishedReportUrl(): Promise<string> {
    Logger.log("Getting the published report URL");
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

  async deleteReport(reportName: string) {
    Logger.log(`Deleting report with name '${reportName}'`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    await this.page
      .locator(await this.reportsPage.getReportInTableLocatorByName(reportName))
      .hover();
    await this.page
      .locator(await this.reportsPage.getReportActionButtonItTableLocatorByName(reportName))
      .click();
    await this.clickOnUIButton(buttons.Delete);
    await this.clickOnUIButton(buttons.Delete);
    if (reportName.includes('Untitled')){
      await BaseSteps.waitForMiliseconds(3000);
    } else {
      const locator = this.page.locator(await this.reportsPage.getReportInTableLocatorByName(reportName));
      await locator.waitFor({ state: 'hidden', timeout: config.defaultActionTimeout });
    }
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
  }

  async getArraytOfReportsInTable(): Promise<ElementHandle[]> {
    Logger.log(`Fetching reports from the table`);
    Logger.log(`\nFound ${await this.page.locator(await this.reportsPage.getReportInTableLocator()).count()} reports`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    return await this.page.locator(await this.reportsPage.getReportInTableLocator()).elementHandles();
  }

  async deleteReportsCreatedByScenarios(): Promise<void> {
    Logger.log(`Checking for reports containing 'report+' in their names`);
    // Fetch all report ElementHandles
    const reports = await this.getArraytOfReportsInTable();
    // Loop through each ElementHandle and check for 'report+'
    for (const report of reports) {
      const reportText = await report.innerText();
      if (reportText.includes('report+')) {
        Logger.log(`\nDeleting report with with matching name '${reportText}'`);
        try {
          await this.deleteReport(reportText);
        } catch(error){
          Logger.log(`\n\nUnable to delete ${reportText}`);
        }
      }
    }
  }

  async deleteUntitledReports(): Promise<void> {
    Logger.log(`Checking for reports containing 'Untitled' in their names`);
    // Fetch all report ElementHandles
    const reports = await this.getArraytOfReportsInTable();
    // Loop through each ElementHandle and check for 'Untitled'
    for (const report of reports) {
      const reportText = await report.innerText();
      if (reportText.includes('Untitled')) {
        Logger.log(`\nDeleting report with with matching name '${reportText}'`);
        try {
          await this.deleteReport(reportText);
        } catch(error){
          Logger.log(`\n\nUnable to delete ${reportText}`);
        }
      }
    }
  }

  async addFilter(filterType: string, filterCondition: string, filterValue: string) {
    Logger.log(`Adding filter with type '${filterType}', condition '${filterCondition}', and value '${filterValue}'`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    await BaseSteps.waitForMiliseconds(300);
    await this.clickOnUIButton(buttons.AddFilter);
    await BaseSteps.waitForMiliseconds(300);
    if (filterType !== addFilterType.Default) {
      const filterTypeLocator = await this.reportsPage.getDropdownItemLocatorByName(filterType);
      await this.page.locator(this.reportsPage.selectFilterTypeLocator)
        .hover();
      await this.page.locator(this.reportsPage.selectFilterTypeLocator)
        .click();
      await BaseSteps.waitForMiliseconds(300);
      // await this.page.click(filterTypeLocator, { force: true });
      // todo: replace this
      await this.page.evaluate((xpath) => {
        const result = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
        const element = result.singleNodeValue as HTMLElement;
        if (element) {
          element.click();
        } else {
          throw new Error(`Element with XPath ${xpath} not found`);
        }
      }, filterTypeLocator);
      // todo: with this
      // await this.enhancedClick(filterTypeLocator);
      await BaseSteps.waitForMiliseconds(300);
    }
    if (filterCondition !== addFilterConditions.Default) {
      const filterConditionLocator = await this.reportsPage.getDropdownItemLocatorByName(filterCondition);
      await this.page.locator(this.reportsPage.selectFilterConditionDroprownLocator)
        .hover();
      await this.page.locator(this.reportsPage.selectFilterConditionDroprownLocator)
        .click();
      await BaseSteps.waitForMiliseconds(300);
      // await this.page.click(filterConditionLocator, { force: true });
      // todo: replace this
      await this.page.evaluate((xpath) => {
        const result = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
        const element = result.singleNodeValue as HTMLElement;
        if (element) {
          element.click();
        } else {
          throw new Error(`Element with XPath ${xpath} not found`);
        }
      }, filterConditionLocator);
      // todo: with this
      // await this.enhancedClick(filterConditionLocator);
      await BaseSteps.waitForMiliseconds(300);
    }
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.reportsPage.filterValueInputFieldLocator, filterValue);
    await BaseSteps.waitForMiliseconds(300);
    await this.clickOnUIButton(buttons.Apply);
    await BaseSteps.waitForMiliseconds(300);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
  }

  async deleteFilter(filterType: string, filterCondition: string, filterValue: string) {
    Logger.log(`Deleting filter with type '${filterType}', condition '${filterCondition}', and value '${filterValue}'`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    await BaseSteps.waitForMiliseconds(300);
    const deleteButtonLocator = await this.reportsPage.getDeleteFilterButtonLocatorByValue(filterType, filterCondition, filterValue);
    // await this.page.click(deleteButtonLocator, { force: true });
    // todo: replace this
    await this.page.evaluate((xpath) => {
      const result = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
      const element = result.singleNodeValue as HTMLElement;
      if (element) {
        element.click();
      } else {
        throw new Error(`Element with XPath ${xpath} not found`);
      }
    }, deleteButtonLocator);
    // todo: with this
    // await this.enhancedClick(deleteButtonLocator);
    await BaseSteps.waitForMiliseconds(300);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
  }

  async selectAdAccount(accountName: string) {
    Logger.log(`Selecting ad account '${accountName}'`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    const dropdownLocator = this.reportsPage.selectAdAccountDropdownLocator;
    const accountItemLocator = await this.reportsPage.getDropdownItemLocatorByName(accountName);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.locator(dropdownLocator).hover();
    await this.page.locator(dropdownLocator).click();
    await BaseSteps.waitForMiliseconds(300);
    // await this.page.click(accountItemLocator, { force: true });
    // todo: replace this
    await this.page.evaluate((xpath) => {
      const result = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
      const element = result.singleNodeValue as HTMLElement;
      if (element) {
        element.click();
      } else {
        throw new Error(`Element with XPath ${xpath} not found`);
      }
    }, accountItemLocator);
    // todo: with this
    // await this.enhancedClick(accountItemLocator);
    await BaseSteps.waitForMiliseconds(300);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
  }

  async SwitchReportToPublicAndReturnLink(): Promise<string> {
    Logger.log(`Switch active report to public`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    await this.clickOnUIButton(buttons.ShareReport);
    const currentPrivacySetting = await this.page.textContent(this.reportsPage.changeReportPrivacyButtonLocator);
    if (currentPrivacySetting !== `${messages.Public}`) {
        await this.page.click(this.reportsPage.changeReportPrivacyButtonLocator);
        await this.page.click(this.reportsPage.switchReportToPublicButtonLocator);
    }
    await this.UIElementShouldBeDisplayed(buttons.CopyLink);
    await BaseSteps.waitForMiliseconds(1000);
    if (!(await this.page.isVisible(await this.basePage.getUiButtonLocator(buttons.CopyLink)))){
      await this.clickOnUIButton(buttons.ShareReport);
    }
    await this.UIElementShouldBeDisplayed(messages.Public);
    await BaseSteps.waitForMiliseconds(1000);
    await this.clickOnUIButton(buttons.CopyLink);
    await BaseSteps.waitForMiliseconds(300);
    const copiedLink = await this.page.evaluate(() => navigator.clipboard.readText());
    Logger.log(`Copied link: ${copiedLink}`);
    return copiedLink;
  }

  async SwitchReportToPrivateAndReturnLink(): Promise<string> {
    Logger.log(`Switch active report to public`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    await this.clickOnUIButton(buttons.ShareReport);
    const currentPrivacySetting = await this.page.textContent(this.reportsPage.changeReportPrivacyButtonLocator);
    if (currentPrivacySetting !== `${messages.Private}`) {
        await this.page.click(this.reportsPage.changeReportPrivacyButtonLocator);
        await this.page.click(this.reportsPage.switchReportToPrivateButtonLocator);
    }
    await this.UIElementShouldBeDisplayed(buttons.CopyLink);
    await BaseSteps.waitForMiliseconds(300);
    if (!(await this.page.isVisible(await this.basePage.getUiButtonLocator(buttons.CopyLink)))){
      await this.clickOnUIButton(buttons.ShareReport);
    }
    await this.UIElementShouldBeDisplayed(messages.Private);
    await this.clickOnUIButton(buttons.CopyLink);
    const copiedLink = await this.page.evaluate(() => navigator.clipboard.readText());
    Logger.log(`Copied link: ${copiedLink}`);
    return copiedLink;
  }


  async deleteReportsWithNamePattern(patterns: string[]) {
    for (const pattern of patterns) {
      const reportLocators = this.page.locator(await this.reportsPage.getReportInTableLocatorByName(pattern));
      const reportCount = await reportLocators.count();
      
      for (let i = 0; i < reportCount; i++) {
        const reportName = await reportLocators.nth(i).textContent();
        if (reportName) {
          await this.deleteReport(reportName);
        }
      }
    }
  }

  async waitForReportToDisappear(reportName: string) {
    const reportLocator = this.page.locator(await this.reportsPage.getReportInTableLocatorByName(reportName));
    await reportLocator.waitFor({ state: 'detached', timeout: config.defaultActionTimeout });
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

    while (shouldScroll){
      if (await this.page.locator(await this.reportsPage.getDayOnDatepickerByDate(startDate)).isHidden()){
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

  // verifications

  async reportNameInputFieldShouldBeDisplayed(displayed = true) {
    Logger.log(`Checking if report name input field should be displayed: ${displayed}`);
    const timeout = config.defaultActionTimeout;
    const delay = 500; // 0.5 seconds
    const locator = this.reportsPage.reportNameInputFieldLocator;
    for (let timeWaited = 0; timeWaited < timeout; timeWaited += delay) {
      const isVisible = await this.page.isVisible(locator);
      if (isVisible === displayed) {
        return;
      }
      await new Promise(resolve => setTimeout(resolve, delay));
    }
    throw new Error(`Expected report name input field to be ${displayed ? 'visible' : 'hidden'} within ${timeout / 1000} seconds`);
  }

  async reportShouldBeDisplayedInTable(reportName: string, displayed = true) {
    Logger.log(`Checking if report with name '${reportName}' should be displayed in table: ${displayed}`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    const timeout = config.defaultActionTimeout;
    const delay = 500; // 0.5 seconds
    const locator = await this.reportsPage.getReportInTableLocatorByName(reportName);

    for (let timeWaited = 0; timeWaited < timeout; timeWaited += delay) {
      const isVisible = await this.page.isVisible(locator);

      if (isVisible === displayed) {
        return;
      }
      await new Promise(resolve => setTimeout(resolve, delay));
    }

    throw new Error(`Expected report with name '${reportName}' to be ${displayed ? 'visible' : 'hidden'} within ${timeout / 1000} seconds`);
  }

  async checkIfRepostIsDisplayedInTable(reportName: string, displayed = true) {
    Logger.log(`Checking if report with name '${reportName}' should be displayed in table: ${displayed}`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    const timeout = config.defaultActionTimeout / 3;
    const delay = 500; // 0.5 seconds
    const locator = await this.reportsPage.getReportInTableLocatorByName(reportName);

    for (let timeWaited = 0; timeWaited < timeout; timeWaited += delay) {
      const isVisible = await this.page.locator(locator).isVisible();

      if (isVisible === displayed) {
        return true;
      }
      await new Promise(resolve => setTimeout(resolve, delay));
    }

    return false;
  }

  async selectAddAccountDropdownShouldHaveValue(accountName: string) {
    Logger.log(`Checking if add account dropdown should have value '${accountName}'`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    const timeout = config.defaultNavigationTimeout;
    const delay = 500;
    for (let timeWaited = 0; timeWaited < timeout; timeWaited += delay) {
      const actualAddAccount = await this.page.textContent(this.reportsPage.selectAdAccountDropdownLocator);

      if (actualAddAccount === accountName) {
        expect(actualAddAccount).toEqual(accountName);
        return;
      }
      await new Promise(resolve => setTimeout(resolve, delay));
    }
    throw new Error(`Expected account name '${accountName}' not found in dropdown within ${timeout / 1000} seconds`);
  }

  async filterShouldBeDisplayed(filterType: string, filterCondition: string, filterValue: string, displayed = true) {
    Logger.log(`Verifying filter with text '${filterType} ${filterCondition} ${filterValue}' should be displayed: ${displayed}`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    const timeout = config.defaultActionTimeout;
    const delay = 500;
    const locator = await this.reportsPage.getFilterLocatorByValue(filterType, filterCondition, filterValue);

    for (let timeWaited = 0; timeWaited < timeout; timeWaited += delay) {
      const isVisible = await this.page.isVisible(locator);

      if (isVisible === displayed) {
        return;
      }
      await new Promise(resolve => setTimeout(resolve, delay));
    }
    throw new Error(`Expected filter with text '${filterType} ${filterCondition} ${filterValue}' to be ${displayed ? 'visible' : 'hidden'} within ${timeout / 1000} seconds`);
  }

  async verifyPipesCount(elements: Object) {   
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    for (const [pipeName, expectedCount] of Object.entries(elements)) {
      Logger.log(`Verifying count for pipes '${pipeName}' with expected count: ${expectedCount}`);
      try {
        await this.waitForElementCount(await this.reportsPage.getReportPipeLocatorByName(pipeName), expectedCount);
      } catch (error) {
        Logger.log(`Verification failed for pipe '${pipeName}': ${error}`);
        throw error;
      }
    }
  }
}
