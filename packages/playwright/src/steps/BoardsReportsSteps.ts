import fs from 'fs';
import { Locator, Page, expect } from '@playwright/test';
import axios from 'axios';
import { PNG } from 'pngjs';
import sharp from 'sharp';
import { BaseSteps } from './BaseSteps';
import { ReportsPage } from '../pages/BoardsReportsPage';
import { config } from '../utils/config';
import { addFilterConditions } from '../utils/enum/addFilterConditions';
import { addFilterType } from '../utils/enum/addFilterType';
import { buttons } from '../utils/enum/buttons';
import { customDimensionNames } from '../utils/enum/customDimensionsNames';
import { labels } from '../utils/enum/labels';
import { loadingSpinnerValues } from '../utils/enum/loadingSpinnerValues';
import { messages } from '../utils/enum/messages';
import { screenshotsPath } from '../utils/enum/screenshotsPath';
import { Logger } from '../utils/logger';

const pixelmatch = (await import('pixelmatch')).default;

export interface CustomBreakdown {
  name?: string;
  key?: string;
  groups: {
    name: string;
    operator: 'contains' | 'not contains';
    value?: string;
    matched?: number;
  }[];
}

export class ReportsSteps extends BaseSteps {
  private reportsPage: ReportsPage;

  constructor(page: Page) {
    super(page);
    this.reportsPage = new ReportsPage(page);
  }

  // interractions

  async getReportPage() {
    return this.reportsPage;
  }

  async createBoard(boardName: string, boardDescription: string, boardsArray?: string[]) {
    Logger.log(`Creating board with name '${boardName}' and description '${boardDescription}'`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.click(this.reportsPage.createBoardButtonLocator);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.click(this.reportsPage.createBoardGlobally);
    await BaseSteps.waitForMiliseconds(300);
    await this.itemShouldBeDisplayedInTable(labels.UntitledBoard);
    await BaseSteps.waitForMiliseconds(3000);
    await this.page.fill(this.reportsPage.report_board_NameInputFieldLocator, boardName);
    await BaseSteps.waitForMiliseconds(3000);
    await this.page.fill(
      this.reportsPage.report_board_DescriptionInputFieldLocator,
      boardDescription
    );
    await BaseSteps.waitForMiliseconds(3000);
    try {
      await this.expandBoard(boardName);
    } catch {
      await this.expandBoard(labels.UntitledBoard);
    }
    if (boardsArray) {
      boardsArray.push(boardName);
    }
    return boardsArray ? boardsArray : [];
  }

  async createSubboard(parentBoardName: string, subboardName: string, subboardDescription: string) {
    Logger.log(
      `Creating subboard with name '${subboardName}' and description '${subboardDescription}'`
    );

    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    const boardInTable = this.page.locator(
      await this.reportsPage.getReport_Board_InTableLocatorByName(parentBoardName)
    );
    await boardInTable.hover();
    await boardInTable.click();
    const actionButtonForItemInTable = boardInTable.locator(
      this.reportsPage.createBoardReportbuttonLocator
    );
    await actionButtonForItemInTable.hover();
    await actionButtonForItemInTable.click({ force: true });
    await BaseSteps.waitForMiliseconds(2000);
    await this.page.click(this.reportsPage.createSubboardbuttonLocator);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    await BaseSteps.waitForMiliseconds(1000);
    await this.itemShouldBeDisplayedInTable(labels.UntitledBoard);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.reportsPage.report_board_NameInputFieldLocator, subboardName);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(
      this.reportsPage.report_board_DescriptionInputFieldLocator,
      subboardDescription
    );
    await BaseSteps.waitForMiliseconds(300);
    try {
      await this.expandBoard(subboardName);
    } catch {
      await this.expandBoard(labels.UntitledBoard);
    }
  }

  async expandBoard(boardName: string) {
    Logger.log(`Expand board with name '${boardName}'`);
    const boardInTable = this.page.locator(
      await this.reportsPage.getReport_Board_InTableLocatorByName(boardName)
    );
    await BaseSteps.waitForMiliseconds(1000);
    await boardInTable.click();
    await BaseSteps.waitForMiliseconds(1000);
    const expandButtonForItemInTable = boardInTable.locator(
      this.reportsPage.expandBoardButtonLocator
    );
    await expandButtonForItemInTable.hover();
    await BaseSteps.waitForMiliseconds(1000);
    await expandButtonForItemInTable.click();
    await BaseSteps.waitForMiliseconds(1000);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
  }

  async expandReport(reportName: string) {
    Logger.log(`Expand report with name ${reportName}`);
    const reportInTable = this.page.locator(
      await this.reportsPage.getReport_Board_InTableLocatorByName(reportName)
    );
    await reportInTable.click();
    await BaseSteps.waitForMiliseconds(1000);
  }

  async opeenSubboardOnPublishedBoard(subboardName: string) {
    Logger.log(`Open subboard with name '${subboardName}'`);
    const reportToShow = this.page.locator(
      await this.reportsPage.getSubboardLocatorByName(subboardName)
    );
    await BaseSteps.waitForMiliseconds(1000);
    await reportToShow.click();
    await BaseSteps.waitForMiliseconds(1000);
  }

  async openReportOnPublishedBoard(reportName: string) {
    Logger.log(`Open report with name '${reportName}'`);
    const reportToShow = this.page.locator(
      await this.reportsPage.getPublishedReportLocatorByName(reportName)
    );
    await reportToShow.first().click();
    await BaseSteps.waitForMiliseconds(1000);
  }

  async clickOnBreadcrumbPage(pageName: string) {
    Logger.log(`Open breadcrumb page with name ${pageName}`);
    const pageToOpen = this.page.locator(
      await this.reportsPage.getBreadcrumbLocatorByName(pageName)
    );
    await pageToOpen.click();
    await BaseSteps.waitForMiliseconds(1000);
  }

  async clickOnReportByName(reportName: string) {
    Logger.log(`Click on report with name ${reportName}`);
    const reportToClick = this.page.locator(
      await this.reportsPage.getReportLocatorByName(reportName)
    );
    await reportToClick.click();
    await BaseSteps.waitForMiliseconds(1000);
  }

  async createReportInBoard(boardName: string, reportName: string, reportDescription: string) {
    Logger.log(`Create report with name "${reportName}" and description '${reportDescription}'`);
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
    await BaseSteps.waitForMiliseconds(2500);
    await this.page.click(this.reportsPage.createReportbuttonLocator);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    await BaseSteps.waitForMiliseconds(1500);
    await this.page.fill(this.reportsPage.report_report_NameInputFieldLocator, reportName);
    await BaseSteps.waitForMiliseconds(3000);
    await this.page.fill(
      this.reportsPage.report_board_DescriptionInputFieldLocator,
      reportDescription
    );
    await BaseSteps.waitForMiliseconds(3000);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    await this.clickOnUIButton(buttons.SaveReport);
    await BaseSteps.waitForMiliseconds(1000);
  }

  async createReportInBoardUsingMainPlusButton(
    boardName: string,
    reportName: string,
    reportDescription: string
  ) {
    Logger.log(`Create report with name "${reportName}" and description '${reportDescription}'`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    const boardInTable = this.page.locator(
      await this.reportsPage.getReport_Board_InTableLocatorByName(boardName)
    );
    await boardInTable.hover();
    await boardInTable.click();
    await this.clickOnUIButton(buttons.AddReport);
    await BaseSteps.waitForMiliseconds(2500);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    await BaseSteps.waitForMiliseconds(2500);
    await this.page.fill(this.reportsPage.report_report_NameInputFieldLocator, reportName);
    await BaseSteps.waitForMiliseconds(1000);
    await this.page.fill(
      this.reportsPage.report_board_DescriptionInputFieldLocator,
      reportDescription
    );
    await BaseSteps.waitForMiliseconds(1000);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    await this.clickOnUIButton(buttons.SaveReport);
    await BaseSteps.waitForMiliseconds(1000);
  }

  async duplicateReportInBoardFromSidebar(boardName: string, reportName: string) {
    Logger.log(`Duplicate report "${reportName}" from board '${boardName}'`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    const boardInTable = this.page.locator(
      await this.reportsPage.getReport_Board_InTableLocatorByName(boardName)
    );
    await boardInTable.hover();
    await boardInTable.click();
    await BaseSteps.waitForMiliseconds(300);
    const reportInBoard = this.page.locator(
      await this.reportsPage.getReport_Board_InTableLocatorByName(reportName)
    );
    await reportInBoard.hover();
    await reportInBoard.click();
    await BaseSteps.waitForMiliseconds(300);
    const actionButtonForItemInTable = reportInBoard.locator(
      this.reportsPage.boardActionButtonLocator
    );
    await actionButtonForItemInTable.hover();
    await actionButtonForItemInTable.click({ force: true });
    await BaseSteps.waitForMiliseconds(1000);
    await this.page.click(this.reportsPage.duplicateContentItemLocator);
    await BaseSteps.waitForMiliseconds(2000);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
  }

  async duplicateReportInBoardFromMainActionButton(boardName: string, reportName: string) {
    Logger.log(`Duplicate report "${reportName}" from board '${boardName}'`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    const boardInTable = this.page.locator(
      await this.reportsPage.getReport_Board_InTableLocatorByName(boardName)
    );
    await boardInTable.hover();
    await boardInTable.click();
    await BaseSteps.waitForMiliseconds(300);
    const reportInBoard = this.page.locator(
      await this.reportsPage.getReport_Board_InTableLocatorByName(reportName)
    );
    await reportInBoard.hover();
    await reportInBoard.click();
    await BaseSteps.waitForMiliseconds(1000);
    await this.page.click(this.reportsPage.contentItemActionsMenuButtonLocator, { force: true });
    await BaseSteps.waitForMiliseconds(1000);
    await this.page.click(this.reportsPage.duplicateContentItemLocator);
    await BaseSteps.waitForMiliseconds(2000);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
  }

  async getPublishedReportUrl(): Promise<string> {
    Logger.log('Getting the published report URL');
    const attributeValue = await this.page
      .locator(this.reportsPage.publishedPageURLLocator)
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

  async deleteBoard(boardName: string) {
    Logger.log(`Deleting board with name '${boardName}'`);
    await this.deleteItemInSidebarByName(boardName);
  }

  async deleteReport(reportName: string) {
    Logger.log(`Deleting report with name '${reportName}'`);
    await this.deleteItemInSidebarByName(reportName);
  }

  async deleteItemInSidebarByName(itemName: string) {
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    const itemInTable = this.page.locator(
      await this.reportsPage.getReport_Board_InTableLocatorByName(itemName)
    );
    await this.deleteItemInSidebarByLocator(itemInTable);
    await itemInTable.waitFor({ state: 'hidden', timeout: config.defaultActionTimeout });
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
  }

  async deleteItemInSidebarByLocator(locator: Locator) {
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    await BaseSteps.waitForMiliseconds(1000);
    const actionButtonForItemInTable = locator.locator(this.reportsPage.boardActionButtonLocator);
    await BaseSteps.waitForMiliseconds(1000);
    await actionButtonForItemInTable.hover();
    await BaseSteps.waitForMiliseconds(1000);
    await actionButtonForItemInTable.click();
    await BaseSteps.waitForMiliseconds(1000);
    await this.page.click(this.reportsPage.deleteContentItemLocator);
    await BaseSteps.waitForMiliseconds(1000);

    const deleteButtonLocator = this.page.locator(
      await this.basePage.getUiButtonLocator(buttons.Delete)
    );
    try {
      await deleteButtonLocator.waitFor({ state: 'visible', timeout: 3000 });
      await this.clickOnUIButton(buttons.Delete);
    } catch (e) {
      Logger.log('Delete button not visible or timed out, trying alternative approach');
      // Try clicking any visible delete button
      await this.page.click('button:has-text("Delete")', { timeout: 3000 });
    }
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
  }

  async getArrayOfUntitledBoards(): Promise<Locator[]> {
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    const locatorString = this.reportsPage.untitledBoardLocator;
    const elements = await this.page.locator(locatorString).all();
    return elements;
  }

  async addGroupByDimensionFilter(dimensionName: string) {
    Logger.log(`Adding group by filter with name '${dimensionName}'`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.click(this.reportsPage.groupByDropdownLocator);
    await BaseSteps.waitForMiliseconds(300);

    await this.page.click(
      await this.reportsPage.getGroupByDimensionOptionLocator(customDimensionNames.Custom)
    );

    await BaseSteps.waitForMiliseconds(300);
    try {
      await this.UIElementShouldBeDisplayed(dimensionName);
      await BaseSteps.waitForMiliseconds(300);
    } catch (error) {
      await this.UIElementShouldBeDisplayed(dimensionName, false);
      await BaseSteps.waitForMiliseconds(300);
      // await this.forceClickOnXPATHLocator(
      //   await this.basePage.getUiElementLocator(buttons.ShowMore)
      // );
      // await BaseSteps.waitForMiliseconds(300);
    }

    const customDimensionFilterLocator = await this.reportsPage.getOptionLocator(dimensionName);
    await this.forceClickOnXPATHLocator(customDimensionFilterLocator);
    await BaseSteps.waitForMiliseconds(300);
  }

  async createCustomPrimaryBreakdown(dimension: CustomBreakdown) {
    Logger.log(`Starting creating custom breakdown`);

    const title = 'Custom breakdown';

    const dropdown = this.page.locator(this.reportsPage.groupByDropdownLocator);
    const form = this.page.locator(this.reportsPage.customBreakdownFormLocator);

    Logger.log(`Opening breakdown creating form`);
    await dropdown.click();
    await this.page.locator(this.reportsPage.groupByCustomDropdownLocator).click();

    Logger.log(`Checking that dropdown label is changed`);
    await expect(dropdown).toHaveAccessibleName(`Group by: ${title}`);

    await expect(form).toBeVisible();
    await this.fillCustomBreakdownForm(dimension);

    const dimensionTitleInput = await form.locator(
      this.reportsPage.customBreakdownNameFieldLocator
    );

    await BaseSteps.forceWaitFor(async () => {
      return (await dimensionTitleInput.getAttribute('placeholder')) !== 'Custom breakdown';
    }),
      { timeout: 60000 };

    await BaseSteps.waitForMiliseconds(5000);

    const placeholder = await dimensionTitleInput.getAttribute('placeholder');

    await Logger.log(`Submitting form`);
    await form.locator(this.reportsPage.submitBreakdownForm).click();
    await expect(form).toBeHidden();

    dimension.name = placeholder;

    Logger.log(`Checking that dropdown label is changed`);

    await expect(dropdown).toHaveAccessibleName(`Group by: ${dimension.name}`);

    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.animatePulse, false);

    Logger.log(`Checking table columns updated`);
    await this.checkTableColumns([
      dimension,
      { name: 'Amount spent' },
      { name: 'Clicks' },
      { name: 'Impressions' }
    ]);

    Logger.log(`Checking bar chart columns updated`);
    await this.checkBarChartColumns([dimension]);

    Logger.log(`Finished creating custom breakdown: ${dimension.name}`);
  }

  async editCustomPrimaryBreakdown(dimension: CustomBreakdown) {
    Logger.log(`Starting updating custom breakdown: ${dimension.name}`);

    const dropdown = this.page.locator(this.reportsPage.groupByDropdownLocator);
    const form = this.page.locator(this.reportsPage.customBreakdownFormLocator);

    Logger.log(`Opening breakdown editing form`);
    // await dropdown.locator('+ div').getByTestId('create-breakdown-button').click();
    await dropdown.click();
    await this.page.locator(this.reportsPage.groupByCustomDropdownLocator).click();

    await expect(form).toBeVisible();

    await this.fillCustomBreakdownForm(dimension);

    Logger.log(`Submitting form`);
    await form.locator(this.reportsPage.submitBreakdownForm).click();
    await expect(form).toBeHidden();

    Logger.log(`Checking that dropdown label is changed`);
    await expect(dropdown).toHaveAccessibleName(`Group by: ${dimension.name}`);

    Logger.log(`Checking table columns updated`);
    await this.checkTableColumns([
      dimension,
      { name: 'Amount spent' },
      { name: 'Clicks' },
      { name: 'Impressions' }
    ]);

    Logger.log(`Checking bar chart columns updated`);
    await this.checkBarChartColumns([dimension]);

    Logger.log(`Finished updating custom breakdown: ${dimension.name}`);
  }

  async saveCustomBreakdownAsDimension(dimension: CustomBreakdown) {
    Logger.log(`Starting saving custom breakdown aas dimension: ${dimension.name}`);

    const dropdown = this.page.locator(this.reportsPage.groupByDropdownLocator);
    const form = this.page.locator(this.reportsPage.customBreakdownFormLocator);

    Logger.log(`Opening breakdown editing form`);
    // await dropdown.locator('+ div').getByTestId('edit-breakdown').click();
    await dropdown.click();
    await this.page.locator(this.reportsPage.groupByCustomDropdownLocator).click();

    await expect(form).toBeVisible();

    await this.fillCustomBreakdownForm(dimension);
    await this.saveCustomPrimaryDimension();

    Logger.log(`Checking that dropdown label is changed`);
    await expect(dropdown).toHaveAccessibleName(`Group by: ${dimension.name}`);

    await this.checkTableColumns([
      dimension,
      { name: 'Amount spent' },
      { name: 'Clicks' },
      { name: 'Impressions' }
    ]);

    await this.checkBarChartColumns([dimension]);

    if (dimension.name) {
      Logger.log(`Checking saved breakdown appeares in breakdown menu`);

      await dropdown.click();
      await expect(
        this.page.locator(await this.reportsPage.getOptionLocator(dimension.key))
      ).toBeChecked();
      await dropdown.click({ force: true });
    }

    Logger.log(`Finished saving custom breakdown aas dimension: ${dimension.name}`);
  }

  async createCustomSecondaryBreakdown(
    dimension: CustomBreakdown,
    primaryDimension: CustomBreakdown
  ) {
    Logger.log(`Starting creating custom breakdown`);

    const title = 'Custom breakdown';
    const dropdown = this.page.locator(this.reportsPage.groupBySecondaryDropdownLocator);
    const form = this.page.locator(this.reportsPage.customBreakdownFormLocator);
    const breakdownsList = this.page.locator(this.reportsPage.breakdownListLocator);
    const secondTag = breakdownsList.locator('[data-testid="select-breakdown-dropdown"]').nth(1);

    // await expect(form).toBeVisible();

    Logger.log(`Opening breakdown creating form`);
    await dropdown.click();
    try {
      await this.page.locator(this.reportsPage.groupByCustomDropdownLocator).nth(1).click();
    } catch (e) {
      await this.page.locator(this.reportsPage.groupByCustomDropdownLocator).click();
    }

    Logger.log(`Checking that new tag appeared`);
    // await expect(firstTag).toHaveAttribute('data-key', 'custom');
    await expect(secondTag).toHaveAccessibleName(title);

    await expect(form).toBeVisible();
    await expect(form.locator(this.reportsPage.customBreakdownNameFieldLocator)).toBeVisible();
    await expect(form.locator(this.reportsPage.customBreakdownNameFieldLocator)).toHaveValue('');
    await expect(form.locator(this.reportsPage.customBreakdownNameFieldLocator)).toHaveAttribute(
      'placeholder',
      title
    );

    await this.fillCustomBreakdownForm(dimension);

    const dimensionTitleInput = await form.locator(
      this.reportsPage.customBreakdownNameFieldLocator
    );

    await BaseSteps.forceWaitFor(
      async () => {
        return (await dimensionTitleInput.getAttribute('placeholder')) !== 'Custom breakdown';
      },
      { timeout: 60000 }
    );

    await BaseSteps.waitForMiliseconds(7000);

    const placeholder = await dimensionTitleInput.getAttribute('placeholder');

    Logger.log(`Submitting form`);
    await form.locator(this.reportsPage.submitBreakdownForm).click();
    await expect(form).toBeHidden();

    dimension.name = placeholder;

    Logger.log(`Checking that tag label is changed`);
    await expect(secondTag).toHaveAccessibleName(dimension.name);

    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.animatePulse, false);

    Logger.log(`Checking table columns updated`);
    await this.checkTableColumns([
      {
        name: primaryDimension.name
      },
      { name: dimension.name },
      { name: 'Amount spent' },
      { name: 'Clicks' },
      { name: 'Impressions' }
    ]);

    Logger.log(`Finished creating custom breakdown: ${dimension.name}`);
  }

  async saveCustomPrimaryDimension() {
    Logger.log(`Saving dimension`);

    const form = this.page.locator(this.reportsPage.customBreakdownFormLocator);

    await form.locator(this.reportsPage.saveBreakdownForm).click();

    await expect(this.page.getByTestId('custom-dimension-form')).toBeVisible();

    Logger.log(`Submiting custom group form`);
    await this.page
      .getByTestId('custom-dimension-form')
      .getByRole('button', { name: buttons.CreateDimension })
      .click();

    await expect(this.page.getByTestId('custom-dimension-form')).toBeHidden({ timeout: 100000 });

    Logger.log(`Dimension created`);
  }

  async fillCustomBreakdownForm(breakdown: {
    name?: CustomBreakdown['name'];
    groups?: CustomBreakdown['groups'];
  }) {
    Logger.log(`Editing custom breakdown form`);

    const form = this.page.locator(this.reportsPage.customBreakdownFormLocator);

    // Check that the form contains the proper placeholder for the breakdown name input
    const dimensionTitleInput = form.locator(this.reportsPage.customBreakdownNameFieldLocator);
    await expect(dimensionTitleInput).toBeVisible();
    // await expect(dimensionTitleInput).toHaveAttribute('placeholder', breakdown.name || 'Custom breakdowns');

    // Fill breakdown name
    if (breakdown.name) {
      Logger.log(`Filling breakdown name: ${breakdown.name}`);
      await dimensionTitleInput.fill(breakdown.name);
      await expect(dimensionTitleInput).toHaveValue(breakdown.name);
    }

    // Fill group names for each expression
    if (breakdown.groups) {
      for (let i = 0; i < breakdown.groups.length; i++) {
        const groupNameInput = form
          .getByTestId(`breakdown-group-${i + 1}`)
          .locator(`label[for="expressions.${i}.groupName"]`);

        Logger.log(`Filling breakdown group-${i} name: ${breakdown.groups?.[i].name}`);

        await groupNameInput.click();
        await groupNameInput.fill(breakdown.groups?.[i].name);
      }

      // Check if the dimension title input placeholder has been updated to match the group names
      // const updatedTitle = breakdown.groups.map((gr) => gr.name).join(' vs. ') || '';
      // await expect(dimensionTitleInput).toHaveAttribute('placeholder', updatedTitle);

      // Check if the dimension title input placeholder has been updated to match the group names
      for (const group of breakdown.groups) {
        const index = breakdown.groups.indexOf(group);

        Logger.log(`Filling breakdown group-${index} filters: ${group}`);

        const row = form.getByTestId(`breakdown-group-${index + 1}`);

        await row.locator(this.reportsPage.customBreakdownAddRuleLocator).click();

        const filtersForm = await this.page.locator(this.reportsPage.customBreakdownFiltersForm);

        // we need to a short delay before opening a second filter condition popover
        // or we'll end up with two of them in the DOM leading the following locator to fail
        await BaseSteps.waitForMiliseconds(300);
        await this.page.locator(this.reportsPage.selectFilterConditionDroprownLocator).click();

        const itemLocator = await this.reportsPage.getDropdownItemLocatorByName(group.operator);
        await this.forceClickOnXPATHLocator(itemLocator);

        await expect(filtersForm.locator(this.reportsPage.filterValueInputFieldLocator)).toHaveRole(
          'textbox'
        );

        await filtersForm.locator(this.reportsPage.filterValueInputFieldLocator).click();
        await filtersForm
          .locator(this.reportsPage.filterValueInputFieldLocator)
          .fill(group.value || breakdown.groups[0].name);

        // submit filters
        await filtersForm.locator(this.reportsPage.submitBreakdownFiltersForm).click();

        // check filter applied
        await expect(
          row.getByRole('button', {
            name: `Ad name ${group.operator} ${group.value || breakdown.groups[0].name}`
          })
        ).toBeVisible();

        // check matched count
        // await expect(row.getByText(`${group.matched} ads`)).toBeVisible();
      }
    }
  }

  async checkTableColumns(
    columns: (CustomBreakdown | { name: string; groups?: { name: string; matched?: number }[] })[]
  ) {
    Logger.log(`Checking that dropdown label is changed`);

    for (const column of columns) {
      const columnIndex = columns.indexOf(column);

      await expect(
        this.page.getByTestId('table-header').getByRole('cell').nth(columnIndex)
      ).toHaveAccessibleName(`${column.name}`);

      for (const group of column.groups || []) {
        const rowIndex = (column.groups || []).indexOf(group);
        const rowsLocator = this.page.getByTestId('table-row').nth(rowIndex);

        if (group.matched) {
          await expect(rowsLocator.locator('> td').nth(0)).toHaveAccessibleName(
            `${group.name} ${group.matched} ads`
          );
        } else {
          await expect(rowsLocator.locator('> td').nth(0)).toHaveAccessibleName(`${group.name}`);
        }
      }
    }
  }

  async checkBarChartColumns(
    columns: (CustomBreakdown | { name: string; groups?: { name: string; matched?: number }[] })[]
  ) {
    Logger.log(`Checking bar chart columns updated`);
    for (const column of columns) {
      for (const group of column.groups || []) {
        const index = (column.groups || []).indexOf(group);

        const groupLocator = this.page.getByTestId('bar-chart-groups').locator('> g').nth(index);
        await expect(groupLocator).toHaveAttribute('data-group-index', String(index));
        await expect(groupLocator).toHaveAttribute('data-group-key', group.name);

        const groupTriggersLocator = this.page
          .getByTestId('bar-chart-axis-bottom-tick-info')
          .nth(index);

        await expect(groupTriggersLocator.locator('> text').nth(0)).toHaveAttribute(
          'data-title',
          group.name
        );

        if (group.matched) {
          await expect(groupTriggersLocator.locator('> text').nth(1)).toHaveAttribute(
            'data-title',
            `${group.matched} ads`
          );
        }
      }
    }
  }

  async addFilter(filterType: string, filterCondition: string, filterValue: string) {
    Logger.log(
      `Adding filter with type '${filterType}', condition '${filterCondition}', and value '${filterValue}'`
    );
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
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
    await BaseSteps.waitForMiliseconds(3000);
    const filterValueLocator =
      await this.reportsPage.getAddFilterValueDropdownOptionLocator(filterValue);
    Logger.log(`Filter value locator: ${filterValueLocator}`);
    await this.forceClickOnXPATHLocator(filterValueLocator);
    await BaseSteps.waitForMiliseconds(1000);
    await this.page.locator(this.basePage.applyFilterValueButtonLocator).click();

    await BaseSteps.waitForMiliseconds(1000);
    await this.clickOnUIButton(buttons.Apply);
    await BaseSteps.waitForMiliseconds(300);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
  }

  async deleteFilter(filterType: string, filterCondition: string, filterValue: string) {
    Logger.log(
      `Deleting filter with type '${filterType}', condition '${filterCondition}', and value '${filterValue}'`
    );
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.click(this.reportsPage.removeFilterButtonLocator);
    await BaseSteps.waitForMiliseconds(300);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
  }

  async selectAdAccountForReport(categoryName: string, accountName: string) {
    Logger.log(`Selecting ad account '${accountName}'`);
    await this.selectAdAccount(categoryName, accountName);
  }

  async selectVizualizationModeForReport(modeName: string) {
    const dropdownLocator = this.basePage.selectVizualizationDropdownLocator;
    await BaseSteps.waitForMiliseconds(300);
    await this.page.locator(dropdownLocator).hover();
    await this.page.locator(dropdownLocator).click();
    await BaseSteps.waitForMiliseconds(300);
    await this.forceClickOnXPATHLocator(
      await this.basePage.selectVizualizationModeLocator(modeName)
    );
    await BaseSteps.waitForMiliseconds(300);
    // await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
  }

  async clickOnMultipleSelectionToggle() {
    const dropdownLocator = this.basePage.selectAdAccountDropdownLocator;
    await BaseSteps.waitForMiliseconds(300);
    await this.page.locator(dropdownLocator).hover();
    await this.page.locator(dropdownLocator).click();
    await BaseSteps.waitForMiliseconds(300);
    await this.forceClickOnXPATHLocator(
      await this.basePage.getToggleElementLocatorByName(buttons.MultipleSelection)
    );
    await BaseSteps.waitForMiliseconds(300);
  }

  async SwitchBoardToPublicAndReturnLink(boardName: string): Promise<string> {
    Logger.log(`Switch board ${boardName} to public`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    const activeBoard = this.page.locator(
      await this.reportsPage.getReport_Board_InTableLocatorByName(boardName)
    );
    await activeBoard.click();
    await BaseSteps.waitForMiliseconds(2000);
    await this.UIElementShouldBeDisplayed(buttons.Unpublished);
    await this.clickOnUIButtonByStringLocator(buttons.UnpublishedLocator);
    await this.clickOnUIButton(buttons.PublishBoard);
    await BaseSteps.waitForMiliseconds(1000);
    await this.UIElementShouldBeDisplayed(buttons.Published);
    await this.UIElementShouldBeDisplayed(buttons.UnpublishBoard);
    const urlLocator = this.page.locator(this.reportsPage.publishedPageURLLocator);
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

  async SwitchReportToPublicAndReturnLink(): Promise<string> {
    Logger.log(`Switch active report to public`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    await this.clickOnUIButton(buttons.Save);
    await BaseSteps.waitForMiliseconds(1000);
    await this.UIElementShouldBeDisplayed(buttons.Unpublished);
    await this.clickOnUIButtonByStringLocator(buttons.UnpublishedLocator);
    await this.clickOnUIButton(buttons.PublishReport);
    await BaseSteps.waitForMiliseconds(1000);
    await this.UIElementShouldBeDisplayed(buttons.Published);
    await this.UIElementShouldBeDisplayed(buttons.UnpublishReport);
    const urlLocator = this.page.locator(this.reportsPage.publishedPageURLLocator);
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

  async SwitchBoardToPrivateAndReturnLink() {
    Logger.log(`Switch active board to private`);
    await this.UIElementShouldBeDisplayed(messages.ThereNothingYet);
    await this.UIElementShouldBeDisplayed(buttons.Published);
    await this.clickOnUIButtonByStringLocator(buttons.PublishedLocator);
    await this.clickOnUIButton(buttons.UnpublishBoard);
    await this.UIElementShouldBeDisplayed(buttons.Unpublished);
    await this.UIElementShouldBeDisplayed(buttons.PublishBoard);
  }

  async SwitchReportToPrivateAndReturnLink() {
    Logger.log(`Switch active report to private`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    await this.UIElementShouldBeDisplayed(buttons.Published);
    await this.clickOnUIButtonByStringLocator(buttons.PublishedLocator);
    await this.clickOnUIButton(buttons.UnpublishReport);
    await this.UIElementShouldBeDisplayed(buttons.Unpublished);
    await this.UIElementShouldBeDisplayed(buttons.PublishReport);
  }

  async selectDateRange(startDate: string, endDate: string) {
    Logger.log(`Selecting date range from '${startDate}' to '${endDate}'endDate`);
    let shouldScroll = true;
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    const dropdownLocator = this.reportsPage.datepickerDropdownLocator;
    await BaseSteps.waitForMiliseconds(300);
    await this.page.locator(dropdownLocator).hover();
    await this.page.locator(dropdownLocator).click();
    await BaseSteps.waitForMiliseconds(600);

    while (shouldScroll) {
      if (
        await this.page
          .locator(await this.reportsPage.getDayOnDatepickerByDate(startDate))
          .isHidden()
      ) {
        await this.page.click(this.reportsPage.datepickerPreviousButtonLocator);
        await BaseSteps.waitForMiliseconds(600);
      } else {
        shouldScroll = false;
      }
    }
    await this.page.click(await this.reportsPage.getDayOnDatepickerByDate(startDate));
    await BaseSteps.waitForMiliseconds(600);
    await this.page.click(await this.reportsPage.getDayOnDatepickerByDate(endDate));
    await BaseSteps.waitForMiliseconds(600);
    await this.page.click(this.reportsPage.datepickerApplyButtonLocator);
    await BaseSteps.waitForMiliseconds(600);
  }

  async reportNameInputFieldShouldBeDisplayed(displayed = true) {
    Logger.log(`Checking if report name input field should be displayed: ${displayed}`);
    try {
      await BaseSteps.forceWaitFor(
        async () =>
          (await this.page.isVisible(this.reportsPage.report_report_NameInputFieldLocator)) ===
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
    return await this.checkIfItemIsDisplayedInTable(boardName, displayed);
  }

  async checkIfSubboardIsDisplayedInPublishedBoard(subboardName: string, displayed = true) {
    Logger.log(
      `Checking if subboard with name '${subboardName}' should be displayed in published board: ${displayed}`
    );
    let isVisible = false;
    try {
      await BaseSteps.forceWaitFor(async () => {
        isVisible =
          (await this.page.isVisible(
            await this.reportsPage.getSubboardLocatorByName(subboardName)
          )) === displayed;
        return isVisible;
      });
    } catch (error) {
      Logger.log(`${error}`);
    }
    return isVisible;
  }

  async checkIfReportIsDisplayedInTable(reportName: string, displayed = true) {
    Logger.log(
      `Checking if report with name '${reportName}' should be displayed in table: ${displayed}`
    );
    return this.checkIfItemIsDisplayedInTable(reportName, displayed);
  }

  async checkIfReportIsDisplayedOnPublishedBoard(reportName: string, displayed = true) {
    Logger.log(
      `Checking if report with name '${reportName}' should be displayed on published board: ${displayed}`
    );
    let isVisible = false;
    try {
      await BaseSteps.forceWaitFor(async () => {
        isVisible =
          (await this.page.isVisible(
            await this.reportsPage.getPublishedReportLocatorByName(reportName)
          )) === displayed;
        return isVisible;
      });
    } catch (error) {
      Logger.log(`${error}`);
    }
    return isVisible;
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
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    const locator = this.reportsPage.selectAdAccountDropdownLocator;

    try {
      await BaseSteps.forceWaitFor(async () => {
        const content = await this.page.textContent(locator);

        Logger.log(`\tContent: ${content}`);

        return content === `Account:${accountName}`;
      });
    } catch (error) {
      throw new Error(`${error}\n\tExpected account name '${accountName}' not found in dropdown`);
    }
  }

  async groupByFilterShouldBeDisplayed(dimensionName: string, displayed = true) {
    Logger.log(
      `Verifying group by filter with text '${dimensionName}' should be displayed: ${displayed}`
    );
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    const locator = await this.reportsPage.getGroupByFilterLocatorByValue(dimensionName);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    try {
      await BaseSteps.forceWaitFor(async () => (await this.page.isVisible(locator)) === displayed);
    } catch (error) {
      throw new Error(
        `${error}\n\tExpected group by filter with text 'Group by ${dimensionName}' to be ${displayed ? 'visible' : 'hidden'}`
      );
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
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    const locator = await this.reportsPage.getFilterLocatorByValue(
      filterType,
      filterCondition,
      filterValue
    );
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    try {
      await BaseSteps.forceWaitFor(async () => (await this.page.isVisible(locator)) === displayed);
    } catch (error) {
      throw new Error(
        `${error}\n\tExpected filter with text '${filterType} ${filterCondition} ${filterValue}' to be ${displayed ? 'visible' : 'hidden'}`
      );
    }
  }

  async verifyPipesCount(elements: object) {
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPageSpinner, false);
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

  // Function to download an image from a URL
  async downloadImageFromUrl(url: string, outputPath: string) {
    const response = await axios({
      url,
      responseType: 'arraybuffer'
    });
    fs.writeFileSync(outputPath, response.data);
  }

  // Function to extract the og:image content from the meta tag
  async extractOgImageUrl(): Promise<string> {
    const ogImageLocator = this.page.locator('meta[property="og:image"]');
    const ogImageUrl = await ogImageLocator.getAttribute('content');

    if (!ogImageUrl) {
      throw new Error('og:image meta tag not found or does not contain a content attribute');
    }

    return ogImageUrl;
  }

  // Function to resize an image to a specific size
  async resizeImage(imagePath: string, width: number, height: number, resizedImagePath: string) {
    await sharp(imagePath).resize(width, height).toFile(resizedImagePath); // Save the resized image to a new path
  }

  // Function to compare two images with a similarity threshold
  async compareImages(image1Path: string, image2Path: string, threshold = 0.9) {
    Logger.log(`Resolved path for image1: ${image1Path}`);
    Logger.log(`Resolved path for image2: ${image2Path}`);

    if (!fs.existsSync(image1Path)) {
      throw new Error(`Image not found: ${image1Path}`);
    }
    if (!fs.existsSync(image2Path)) {
      throw new Error(`Image not found: ${image2Path}`);
    }

    // Read the images
    const img1 = PNG.sync.read(fs.readFileSync(image1Path));
    const img2 = PNG.sync.read(fs.readFileSync(image2Path));

    // Prepare a diff image with the same dimensions as img1 (and img2 since they match)
    const { width, height } = img1;
    const diff = new PNG({ width, height });

    // Compare the images
    const numDiffPixels = pixelmatch(
      img1.data,
      img2.data,
      diff.data,
      width,
      height,
      { threshold: 0.1 } // Sensitivity for matching
    );

    // Calculate similarity
    const totalPixels = width * height;
    const similarity = 1 - numDiffPixels / totalPixels;

    Logger.log(`\tImage similarity: ${(similarity * 100).toFixed(2)}%`);

    // Assert that the similarity is greater than or equal to the threshold
    expect(similarity).toBeGreaterThanOrEqual(threshold);
  }

  async switchToNoUiVersionOfPage() {
    Logger.log(`Enable noui`);
    const currentUrl = this.page.url();
    Logger.log(`\tCurrent URL: ${currentUrl}`);
    const updatedUrl = `${currentUrl}?noui=1`;
    Logger.log(`\tNavigating to updated URL: ${updatedUrl}`);
    await this.page.goto(updatedUrl);
  }

  async openAdBreakdownModalByName(adName: string) {
    await this.page.click(await this.reportsPage.getOpenAdBreakdownModalButtonLocator(adName));
    await this.UIElementByLocatorShouldBeDisplayed(
      this.page.locator(this.reportsPage.modalLabelName)
    );
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.modalWindow, false);
  }

  // Function to verify that test-screenshot mathes the etalon
  async verifyIfReportPageMatchEtalonImage(
    etalonScreenshotPath: string,
    testScreenshotPath: string
  ) {
    Logger.log('Verify for reports if:');
    Logger.log(`\t${testScreenshotPath}`);
    Logger.log(`\tmatches`);
    Logger.log(`\t${etalonScreenshotPath}`);
    await this.compareImages(etalonScreenshotPath, testScreenshotPath, 0.8);
  }

  // Main function to verify that a screenshot matches the og:image
  async verifyOGImage() {
    Logger.log(`Verifying og:image`);
    const screenshotPath = screenshotsPath.OGImageScreenshot;
    const downloadedImagePath = screenshotsPath.OGImageDownloaded;
    const resizedImagePath = screenshotsPath.OGImageDownloadedAndResized;

    // Ensure the comparison folder exists
    if (!fs.existsSync(screenshotsPath.FolderForOGImageScreenshots)) {
      fs.mkdirSync(screenshotsPath.FolderForOGImageScreenshots, { recursive: true });
    }

    // Capture a screenshot of the page and save it
    await this.takeScreenshotAndStore(screenshotPath);

    // Dynamically extract the og:image URL from the meta tag
    const ogImageUrl = await this.extractOgImageUrl();
    Logger.log(`\tExtracted og:image URL: ${ogImageUrl}`);

    // Download the og:image to a file
    await this.downloadImageFromUrl(ogImageUrl, downloadedImagePath);

    // Resize the downloaded image to match the screenshot dimensions
    const screenshotImage = PNG.sync.read(fs.readFileSync(screenshotPath));
    await this.resizeImage(
      downloadedImagePath,
      screenshotImage.width,
      screenshotImage.height,
      resizedImagePath
    );

    // Compare the screenshot with the resized downloaded image
    await this.compareImages(screenshotPath, resizedImagePath, 0.8);
  }

  /**
   * Clicks on the first ad thumbnail in the report
   */
  async clickOnAdThumbnail() {
    Logger.log('Clicking on ad thumbnail');
    await this.page.click(this.reportsPage.adThumbnailLocator, { force: true });
  }
}
