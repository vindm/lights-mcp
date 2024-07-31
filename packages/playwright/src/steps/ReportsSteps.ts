import { Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { ReportsPage } from '../pages/ReportsPage';
import { config } from '../utils/config';
import { buttons } from '../utils/enum/buttons';

export class ReportsSteps extends BaseSteps {
  private reportsPage: ReportsPage;

  constructor(page: Page) {
    super(page);
    this.reportsPage = new ReportsPage(page);
  }

  // interractions

  async editReportNameAndDescription(newName: string, newDescription: string) {
    await this.page.fill(this.reportsPage.reportNameInputFieldLocator, newName);
    await this.page.fill(this.reportsPage.reportDescriptionInputFieldLocator, newDescription);
  }

  async getPublishedReportUrl(): Promise<string> {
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
    await this.page
      .locator(await this.reportsPage.getReportItTableLocatorNyName(reportName))
      .hover();
    await this.page
      .locator(await this.reportsPage.getReportActionButtonItTableLocatorNyName(reportName))
      .click();
    await this.clickOnUIButton(buttons.Delete);
    await this.clickOnUIButton(buttons.Delete);
  }

  // verifications

  async reportNameInputFieldShouldBeDisplayed(displayed = true) {
    if (displayed) {
      await this.page.isVisible(this.reportsPage.reportNameInputFieldLocator, {
        timeout: config.defaultActionTimeout
      });
    } else {
      await this.page.isHidden(this.reportsPage.reportNameInputFieldLocator, {
        timeout: config.defaultActionTimeout
      });
    }
  }

  async reportShouldBeDisplayedInTable(reportName: string, displayed = true) {
    if (displayed) {
      await this.page.isVisible(await this.reportsPage.getReportItTableLocatorNyName(reportName), {
        timeout: config.defaultActionTimeout
      });
    } else {
      await this.page.isHidden(await this.reportsPage.getReportItTableLocatorNyName(reportName), {
        timeout: config.defaultActionTimeout
      });
    }
  }
}
