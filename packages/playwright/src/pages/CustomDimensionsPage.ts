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
    '[id="expressions.0.groupName"], [id="expressions.0.expression"]';

  public selectDimensionWithTypeDefine = '[data-key="GROUP_EXPRESSION"]';
  public selectDimensionWithTypeExtract = '[data-key="EXTRACT_EXPRESSION"]';

  // dynamic locators
  async getCustomDimensionRowByName(customDimensionName: string) {
    return `//span[text()="${customDimensionName}"]/ancestor::li`;
  }

  async getCustomDimensionDescriptionByName(customDimensionDescription: string) {
    return `//p[text()="${customDimensionDescription}"]`;
  }
}
