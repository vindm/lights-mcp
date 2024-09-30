import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CustomDimensionsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // locators
  public customDimensionNameInputField = 'form [name="name"]';
  public customDimensionDescriptionInputField = 'form [name="description"]';
  public customDimensionValueInputField =
    '//label[text()="Value" or text()="Value Extractor"]/../../..//input[@id="name"]';

  public selectDimensionWithTypeDefine = '[data-key="GROUP_EXPRESSION"]';
  public selectDimensionWithTypeExtract = '[data-key="EXTRACT_EXPRESSION"]';

  // dynamic locators
  async getCustomDimensionRowByName(customDimensionName: string) {
    return `//span[contains(text(), "${customDimensionName}")]/ancestor::li`;
  }
}
