import { Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { ReportsPage } from '../pages/BoardsReportsPage';
import { CustomDimensionsPage } from '../pages/CustomDimensionsPage';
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
    adAccountCategory: string,
    adAccount: string,
    dimensionFilterType: string,
    dimensionFilterCondition: string,
    dimensionFilterValue: string,
    customDimensionsArray?: [string, string][]
  ) {
    if (!dimensionName.startsWith('Dup')) {
      Logger.log(`Add custom breakdown with
        \tname '${dimensionName}'
        \tdescription '${dimensionDescription}'
        \tdimension type 'Define'
        \tvalue '${dimensionValue}'
        \tad account category '${adAccountCategory}'
        \tadAccount '${adAccount}'
        \tfilter type '${dimensionFilterType}'
        \tfilter condition '${dimensionFilterCondition}'
        \tfilter value '${dimensionFilterValue}'`);
    }
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
    await BaseSteps.waitForMiliseconds(300);
    if (!dimensionName.startsWith('Dup')) {
      await this.clickOnUIButton(buttons.AddDimension);
      await BaseSteps.waitForMiliseconds(300);
      await this.shouldHaveLabelOnModal(labels.CreateCustomDimension);
      await BaseSteps.waitForMiliseconds(300);
    }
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
    if (dimensionValue) {
      await this.page.fill(
        this.customDimensionsPage.customDimensionValueInputField,
        dimensionValue
      );
    }
    await BaseSteps.waitForMiliseconds(300);

    // Select ad account

    await this.selectAdAccount(adAccountCategory, adAccount);

    // Select filter

    // await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    await BaseSteps.waitForMiliseconds(300);
    await this.page.hover(await this.basePage.getUiButtonLocator(buttons.SelectFilters));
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
    // await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    return customDimensionsArray
      ? customDimensionsArray.push([dimensionName, dimensionDescription])
      : null;
  }

  async addCustomDimensionWithExtractType(
    dimensionName: string,
    dimensionDescription: string,
    dimensionValue: string,
    adAccountCategory: string,
    adAccount: string,
    dimensionFilterType: string,
    dimensionFilterCondition: string,
    dimensionFilterValue: string,
    customDimensionsArray?: string[]
  ) {
    Logger.log(`Add custom breakdown with
      \tname '${dimensionName}'
      \tdescription '${dimensionDescription}'
      \tdimension type 'Extract'
      \tExtractor value '${dimensionValue}'
      \tad account category '${adAccountCategory}'
      \tadAccount '${adAccount}'
      \tfilter type '${dimensionFilterType}'
      \tfilter condition '${dimensionFilterCondition}'
      \tfilter value '${dimensionFilterValue}'`);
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

    await this.selectAdAccount(adAccountCategory, adAccount);

    // Select filter

    // await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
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
    // await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    return customDimensionsArray ? customDimensionsArray.push(dimensionName) : null;
  }

  async deleteCustomDimension(customDimensionName: string) {
    Logger.log(`Deleting custom breakdown with name '${customDimensionName}'`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);

    const customDimensionRow = this.page.locator(
      await this.customDimensionsPage.getCustomDimensionRowByName(customDimensionName)
    );
    const customDimensionRowActionButton = customDimensionRow.locator(
      this.customDimensionsPage.actionButtonLocator
    );
    await customDimensionRowActionButton.click({ force: true });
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
      `Checking if custom breakdown with name '${customDimensionName}' should be displayed in table: ${displayed}`
    );
    // await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    try {
      await BaseSteps.forceWaitFor(
        async () =>
          (await this.page.isVisible(
            await this.customDimensionsPage.getCustomDimensionRowByName(customDimensionName)
          )) === displayed
      );
    } catch (error) {
      throw new Error(
        `${error}\n\tExpected custom breakdown with name '${customDimensionName}' to be ${displayed ? 'visible' : 'hidden'}`
      );
    }
  }

  async checkIfCustomDimensionIsDisplayedInTable(
    customDimensionName: string,
    customDimentionDescription: string,
    displayed = true
  ) {
    Logger.log(
      `Checking if custom breakdown with name '${customDimensionName}' is displayed in table: ${displayed}`
    );
    // await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.reportsPagePulse, false);
    let isVisible = false;
    try {
      await BaseSteps.forceWaitFor(async () => {
        const isRowVisible = await this.page.isVisible(
          await this.customDimensionsPage.getCustomDimensionRowByName(customDimensionName)
        );
        const isDescriptionVisible = await this.page.isVisible(
          await this.customDimensionsPage.getCustomDimensionDescriptionByName(
            customDimentionDescription
          )
        );

        isVisible =
          isRowVisible === displayed &&
          (!customDimentionDescription || isDescriptionVisible === displayed);
        return isVisible;
      });
    } catch (error) {
      Logger.log(`${error}`);
    }
    return isVisible;
  }

  async duplicateCustomDimension(
    dimensionName: string,
    duplicatedDimensionName: string,
    dimensionDescription: string,
    dimensionValue: string,
    adAccountCategory: string,
    adAccount: string,
    dimensionFilterType: string,
    dimensionFilterCondition: string,
    dimensionFilterValue: string,
    customDimensionsArray?: [string, string][]
  ) {
    Logger.log(`Duplicate custom breakdown with
      \tname '${dimensionName}'
      \twith new data:
      \tname '${duplicatedDimensionName}'
      \tdescription '${dimensionDescription}'
      \tdimension type 'Define'
      \tvalue '${dimensionValue}'
      \tad account category '${adAccountCategory}'
      \tadAccount '${adAccount}'
      \tfilter type '${dimensionFilterType}'
      \tfilter condition '${dimensionFilterCondition}'
      \tfilter value '${dimensionFilterValue}'`);
    await this.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);

    const customDimensionRow = this.page.locator(
      await this.customDimensionsPage.getCustomDimensionRowByName(dimensionName)
    );
    const customDimensionRowActionButton = customDimensionRow.locator(
      this.customDimensionsPage.actionButtonLocator
    );
    await customDimensionRowActionButton.click();
    await BaseSteps.waitForMiliseconds(300);

    await this.clickOnUIButton(buttons.Duplicate);
    await BaseSteps.waitForMiliseconds(300);
    await this.addCustomDimensionWithDefineType(
      duplicatedDimensionName,
      dimensionDescription,
      dimensionValue,
      adAccountCategory,
      adAccount,
      dimensionFilterType,
      dimensionFilterCondition,
      dimensionFilterValue,
      customDimensionsArray
    );
  }
}
