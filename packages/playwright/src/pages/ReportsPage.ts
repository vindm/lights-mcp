import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ReportsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // locators
  public reportNameInputFieldLocator = 'input[placeholder="Untitled"]';
  public reportDescriptionInputFieldLocator = 'div[placeholder="Add description..."]';
  public publishedReportURLLocator = '[data-tooltip-id="copy-report-link"] input';
  // public publishedReportURLLocator = '[data-testid="copy-report-link"]';
  public selectAdAccountDropdownLocator = '[data-testid="select-ad-account-dropdown"]';
  public datapickerDropdownLocator = '[data-testid="data-picker-dropdown"]';
  public groupByDropdownLocator = '[data-testid="select-breakdown-dropdown"]';
  public selectFilterTypeLocator = '[data-testid="select-filter-type-dropdown"]';
  public selectFilterConditionDroprownLocator = '[data-testid="select-filter-condition-dropdown"]';
  public filterValueInputFieldLocator = '[data-testid="select-filter-value-dropdown"]';

  // dynamic locators

  async getReportItTableLocatorNyName(reportName: string) {
    return `(${this.pageSidebarLocator}//li/div//*[contains(text(),"${reportName}")])[last()]`;
  }

  async getDropdownItemLocatorNyName(itemName: string) {
    return `//span[text()="${itemName}"]/ancestor::div[@role="menuitemradio"]`;
  }

  async getReportActionButtonItTableLocatorNyName(reportName: string) {
    return `(${this.pageSidebarLocator}//li/div//*[contains(text(),"${reportName}")]/../../button)[last()]`;
  }

  async getFilterLocatorByValue(filterType: string, filterCondition: string, filterValue: string, ) {
    return `(//span[contains(., "${filterType}") and contains(., "${filterCondition}") and contains(., "${filterValue}")])[last()]`;
  }

  async getDeleteFilterButtonLocatorByValue(filterType: string, filterCondition: string, filterValue: string, ) {
    return `(//span[contains(., "${filterType}") and contains(., "${filterCondition}") and contains(., "${filterValue}")]/../../../button)[last()]`;
  }
}
