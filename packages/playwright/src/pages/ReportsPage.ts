import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { reportPipes } from '../utils/enum/reportPipes';

export class ReportsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // locators
  public reportNameInputFieldLocator = 'input[placeholder="Untitled"]';
  public reportDescriptionInputFieldLocator = 'div[placeholder="Add description..."]';
  public publishedReportURLLocator = '//h4[text()="This report is live"]/../button/span/..';
  public datepickerDropdownLocator = '[data-testid="date-picker-dropdown"]';
  public groupByDropdownLocator = '[data-testid="select-breakdown-dropdown"]';
  public reachPipeLocator = '[data-group-key="reach"]';
  public clicksPipeLocator = '[data-group-key="clicks"]';
  public spendPipeLocator = '[data-group-key="spend"]';
  public changeReportPrivacyButtonLocator = '[data-test-id="share-button"]';
  public switchReportToPrivateButtonLocator = '[data-test-id="share-option-private"]';
  public switchReportToPublicButtonLocator = '[data-test-id="share-option-public"]';
  public datepickerPreviousButtonLocator = '[aria-label="Previous"]';
  public datepickerNextButtonLocator = '[aria-label="Next"]';
  public addFilterSearchInputLocator = 'input[placeholder="Search value"]';

  // dynamic locators

  async getReportPipeLocatorByName(reportPipeName: string) {
    if (reportPipeName === reportPipes.reach) {
      return '[data-group-key="reach"]';
    } else if (reportPipeName === reportPipes.clicks) {
      return '[data-group-key="clicks"]';
    } else if (reportPipeName === reportPipes.spend) {
      return '[data-group-key="spend"]';
    } else {
      return '';
    }
  }
  async getAddFilterValueDropdownOptionLocator(buttonName: string) {
    return `//div[contains(@data-key, "${buttonName}")]`;
  }

  async getDayOnDatepickerByDate(date: string) {
    return `[aria-label="${date}"]`;
  }

  async getReportInTableLocatorByName(reportName: string) {
    return `(${this.pageSidebarLocator}//li/div//*[contains(text(),"${reportName}")])[last()]`;
  }

  async getReportInTableLocator() {
    return `${this.pageSidebarLocator}//li/div`;
  }

  async getReportActionButtonItTableLocatorByName(reportName: string) {
    return `(${this.pageSidebarLocator}//li/div//*[contains(text(),"${reportName}")]/../../button)[last()]`;
  }

  async getFilterLocatorByValue(filterType: string, filterCondition: string, filterValue: string) {
    return `(//span[contains(., "${filterType}") and contains(., "${filterCondition}") and contains(., "${filterValue}")])[last()]`;
  }

  async getDeleteFilterButtonLocatorByValue(
    filterType: string,
    filterCondition: string,
    filterValue: string
  ) {
    return `(//span[contains(., "${filterType}") and contains(., "${filterCondition}") and contains(., "${filterValue}")]/../../../button)[last()]`;
  }
}
