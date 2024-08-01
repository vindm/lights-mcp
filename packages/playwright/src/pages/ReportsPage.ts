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

  // dynamic locators

  async getReportItTableLocatorNyName(reportName: string) {
    return `(${this.pageSidebarLocator}//li/div//*[contains(text(),"${reportName}")])[last()]`;
  }

  async getReportActionButtonItTableLocatorNyName(reportName: string) {
    return `(${this.pageSidebarLocator}//li/div//*[contains(text(),"${reportName}")]/../../button)[last()]`;
  }
}
