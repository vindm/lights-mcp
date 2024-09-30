import { ElementHandle, Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { CustomDimensionsPage } from '../pages/CustomDimensionsPage';
import { ReportsPage } from '../pages/ReportsPage';
import { config } from '../utils/config';
import { addFilterConditions } from '../utils/enum/addFilterConditions';
import { addFilterType } from '../utils/enum/addFilterType';
import { buttons } from '../utils/enum/buttons';
import { labels } from '../utils/enum/labels';
import { loadingSpinnerValues } from '../utils/enum/loadingSpinnerValues';
import { Logger } from '../utils/logger';

export class CustomDimensionsSteps extends BaseSteps {
  private customDimensionsPage: CustomDimensionsPage;
  private reportsPage: ReportsPage;

  constructor(page: Page) {
    super(page);
    this.customDimensionsPage = new CustomDimensionsPage(page);
    this.reportsPage = new ReportsPage(page);
  }

  // interractions

  async addCustomDimensionWithDefineType(
    dimensionName: string,
    dimensionDescription: string,
    dimensionValue: string,
    adAccount: string,
    dimensionFilterType: string,
    dimensionFilterCondition: string,
    dimensionFilterValue: string,
    customDimensionsArray?: string[]
  ) {
    Logger.log(`Add custom dimension with
      \tname '${dimensionName}'
      \tdescription '${dimensionDescription}'
      \tdimension type 'Define'
      \tvalue '${dimensionValue}'
      \tadAccount '${adAccount}'
      \tfilter type '${dimensionFilterType}'
      \tfilter condition '${dimensionFilterCondition}'
      \tfilter value '${dimensionFilterValue}'
      `);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    await BaseSteps.waitForMiliseconds(300);
    await this.clickOnUIButton(buttons.AddDimension);
    await BaseSteps.waitForMiliseconds(300);
    await this.shouldHaveLabelOnModal(labels.CreateCustomDimension);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.customDimensionsPage.customDimensionNameInputField, dimensionName);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(
      this.customDimensionsPage.customDimensionDescriptionInputField,
      dimensionDescription
    );
    await BaseSteps.waitForMiliseconds(300);
    await this.clickOnUIButton(buttons.DefineDimensionValues);
    await BaseSteps.waitForMiliseconds(300);
    await this.forceClickOnCssLocator(this.customDimensionsPage.selectDimensionWithTypeDefine);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.customDimensionsPage.customDimensionValueInputField, dimensionValue);
    await BaseSteps.waitForMiliseconds(300);

    // Select ad account
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    const dropdownLocator = this.customDimensionsPage.selectAdAccountDropdownLocator;
    const accountItemLocator =
      await this.customDimensionsPage.getDropdownItemLocatorByName(adAccount);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.locator(dropdownLocator).hover();
    await this.page.locator(dropdownLocator).click();
    await BaseSteps.waitForMiliseconds(300);
    await this.forceClickOnXPATHLocator(accountItemLocator);
    await BaseSteps.waitForMiliseconds(300);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);

    // Select filter

    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    await BaseSteps.waitForMiliseconds(300);
    await this.clickOnUIButton(buttons.SelectFilters);
    await BaseSteps.waitForMiliseconds(300);
    if (dimensionFilterType !== addFilterType.Default) {
      const filterTypeLocator =
        await this.customDimensionsPage.getDropdownItemLocatorByName(dimensionFilterType);
      await this.page.locator(this.customDimensionsPage.selectFilterTypeLocator).hover();
      await this.page.locator(this.customDimensionsPage.selectFilterTypeLocator).click();
      await BaseSteps.waitForMiliseconds(300);
      await this.forceClickOnXPATHLocator(filterTypeLocator);
      await BaseSteps.waitForMiliseconds(300);
    }
    if (dimensionFilterCondition !== addFilterConditions.Default) {
      const filterConditionLocator =
        await this.customDimensionsPage.getDropdownItemLocatorByName(dimensionFilterCondition);
      await this.page
        .locator(this.customDimensionsPage.selectFilterConditionDroprownLocator)
        .hover();
      await this.page
        .locator(this.customDimensionsPage.selectFilterConditionDroprownLocator)
        .click();
      await BaseSteps.waitForMiliseconds(300);
      await this.forceClickOnXPATHLocator(filterConditionLocator);
      await BaseSteps.waitForMiliseconds(300);
    }
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.reportsPage.filterValueInputFieldLocator, dimensionFilterValue);
    await BaseSteps.waitForMiliseconds(300);
    await this.clickOnUIButton(buttons.Apply);
    await BaseSteps.waitForMiliseconds(300);
    await this.clickOnUIButton(buttons.CreateDimension);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    return customDimensionsArray ? customDimensionsArray.push(dimensionName) : null;
  }

  async addCustomDimensionWithExtractType(
    dimensionName: string,
    dimensionDescription: string,
    dimensionValue: string,
    adAccount: string,
    dimensionFilterType: string,
    dimensionFilterCondition: string,
    dimensionFilterValue: string,
    customDimensionsArray?: string[]
  ) {
    Logger.log(`Add custom dimension with
      \tname '${dimensionName}'
      \tdescription '${dimensionDescription}'
      \tdimension type 'Extract'
      \tExtractor value '${dimensionValue}'
      \tadAccount '${adAccount}'
      \tfilter type '${dimensionFilterType}'
      \tfilter condition '${dimensionFilterCondition}'
      \tfilter value '${dimensionFilterValue}'
      `);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    await BaseSteps.waitForMiliseconds(300);
    await this.clickOnUIButton(buttons.AddDimension);
    await BaseSteps.waitForMiliseconds(300);
    await this.shouldHaveLabelOnModal(labels.CreateCustomDimension);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.customDimensionsPage.customDimensionNameInputField, dimensionName);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(
      this.customDimensionsPage.customDimensionDescriptionInputField,
      dimensionDescription
    );
    await BaseSteps.waitForMiliseconds(300);
    await this.clickOnUIButton(buttons.DefineDimensionValues);
    await BaseSteps.waitForMiliseconds(300);
    await this.forceClickOnCssLocator(this.customDimensionsPage.selectDimensionWithTypeExtract);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.customDimensionsPage.customDimensionValueInputField, dimensionValue);
    await BaseSteps.waitForMiliseconds(300);

    // Select ad account
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    const dropdownLocator = this.customDimensionsPage.selectAdAccountDropdownLocator;
    const accountItemLocator =
      await this.customDimensionsPage.getDropdownItemLocatorByName(adAccount);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.locator(dropdownLocator).hover();
    await this.page.locator(dropdownLocator).click();
    await BaseSteps.waitForMiliseconds(300);
    await this.forceClickOnXPATHLocator(accountItemLocator);
    await BaseSteps.waitForMiliseconds(300);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);

    // Select filter

    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    await BaseSteps.waitForMiliseconds(300);
    await this.clickOnUIButton(buttons.SelectFilters);
    await BaseSteps.waitForMiliseconds(300);
    if (dimensionFilterType !== addFilterType.Default) {
      const filterTypeLocator =
        await this.customDimensionsPage.getDropdownItemLocatorByName(dimensionFilterType);
      await this.page.locator(this.customDimensionsPage.selectFilterTypeLocator).hover();
      await this.page.locator(this.customDimensionsPage.selectFilterTypeLocator).click();
      await BaseSteps.waitForMiliseconds(300);
      await this.forceClickOnXPATHLocator(filterTypeLocator);
      await BaseSteps.waitForMiliseconds(300);
    }
    if (dimensionFilterCondition !== addFilterConditions.Default) {
      const filterConditionLocator =
        await this.customDimensionsPage.getDropdownItemLocatorByName(dimensionFilterCondition);
      await this.page
        .locator(this.customDimensionsPage.selectFilterConditionDroprownLocator)
        .hover();
      await this.page
        .locator(this.customDimensionsPage.selectFilterConditionDroprownLocator)
        .click();
      await BaseSteps.waitForMiliseconds(300);
      await this.forceClickOnXPATHLocator(filterConditionLocator);
      await BaseSteps.waitForMiliseconds(300);
    }
    await BaseSteps.waitForMiliseconds(300);
    await this.page.fill(this.reportsPage.filterValueInputFieldLocator, dimensionFilterValue);
    await BaseSteps.waitForMiliseconds(300);
    await this.clickOnUIButton(buttons.Apply);
    await BaseSteps.waitForMiliseconds(300);
    await this.clickOnUIButton(buttons.CreateDimension);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    return customDimensionsArray ? customDimensionsArray.push(dimensionName) : null;
  }

  async deleteCustomDimension(customDimensionName: string) {
    Logger.log(`Deleting custom dimension with name '${customDimensionName}'`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    const customDimensionRow = this.page.locator(
      await this.customDimensionsPage.getCustomDimensionRowByName(customDimensionName)
    );
    await customDimensionRow.hover();
    const customDimensionRowActionButton = customDimensionRow.locator(
      this.customDimensionsPage.actionButtonLocator
    );
    await customDimensionRowActionButton.click();
    await this.clickOnUIButton(buttons.Remove);
    await this.clickOnUIButton(buttons.Delete);
    await customDimensionRow.waitFor({ state: 'hidden', timeout: config.defaultActionTimeout });
  }

  async waitForCustomDimensionToDisappear(customDimensionName: string) {
    const customDimensionRowLocator = this.page.locator(
      await this.customDimensionsPage.getCustomDimensionRowByName(customDimensionName)
    );
    await customDimensionRowLocator.waitFor({
      state: 'detached',
      timeout: config.defaultActionTimeout
    });
  }

  async customDimensionShouldBeDisplayedInTable(customDimensionName: string, displayed = true) {
    Logger.log(
      `Checking if custom dimension with name '${customDimensionName}' should be displayed in table: ${displayed}`
    );
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    try {
      await BaseSteps.forceWaitFor(
        async () =>
          (await this.page.isVisible(
            await this.customDimensionsPage.getCustomDimensionRowByName(customDimensionName)
          )) === displayed
      );
    } catch (error) {
      throw new Error(
        `${error}\n\tExpected custom dimension with name '${customDimensionName}' to be ${displayed ? 'visible' : 'hidden'}`
      );
    }
  }

  async checkIfCustomDimensionIsDisplayedInTable(customDimensionName: string, displayed = true) {
    Logger.log(
      `Checking if custom dimension with name '${customDimensionName}' should be displayed in table: ${displayed}`
    );
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPage, false);
    let isVisible = false;
    try {
      await BaseSteps.forceWaitFor(async () => {
        isVisible =
          (await this.page.isVisible(
            await this.customDimensionsPage.getCustomDimensionRowByName(customDimensionName)
          )) === displayed;
        return isVisible;
      });
    } catch (error) {
      Logger.log(`${error}`);
    }
    return isVisible;
  }
}
