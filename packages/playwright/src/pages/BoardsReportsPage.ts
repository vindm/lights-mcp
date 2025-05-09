import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { labels } from '../utils/enum/labels';
import { reportPipes } from '../utils/enum/reportPipes';

export class ReportsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // locators
  public report_board_NameInputFieldLocator = 'input[placeholder="Untitled board"]';
  public report_board_DescriptionInputFieldLocator = 'div[placeholder="Add description..."]';
  public report_report_NameInputFieldLocator = 'input[placeholder="Untitled report"]';
  public publishedPageURLLocator = '//h4/../button/span/..';
  public datepickerDropdownLocator = '[data-testid="date-picker-dropdown"]';
  public groupByDropdownLocator = '[data-testid="select-breakdown-dropdown"]';
  public breakdownListLocator = '[data-testid="breakdowns-list"]';
  public groupBySecondaryDropdownLocator = '[data-testid="select-secondary-breakdown-dropdown"]';
  public groupByCustomDropdownLocator = '[data-testid="create-breakdown-button"]';
  public customBreakdownFormLocator = '[data-testid="create-breakdown-form"]';
  public customBreakdownNameFieldLocator = '[data-testid="breakdown-name-field"]';
  public customBreakdownAddRuleLocator = '[data-testid="add-breakdown-value-rule"]';
  public customBreakdownFiltersForm = '[data-testid="adbreakdown-filter-form"]';
  public submitBreakdownFiltersForm = '[data-testid="submit-breakdown-filter-form"]';
  public submitBreakdownForm = '[data-testid="submit-breakdown-form"]';
  public saveBreakdownForm = '[data-testid="save-breakdown-form"]';
  public impressionsPipeLocator = '[data-group-key="impressions"]';
  public clicksPipeLocator = '[data-group-key="clicks"]';
  public spendPipeLocator = '[data-group-key="spend"]';
  public changeReportPrivacyButtonLocator = '[data-test-id="share-button"]';
  public switchReportToPrivateButtonLocator = '[data-test-id="share-option-private"]';
  public switchReportToPublicButtonLocator = '[data-test-id="share-option-public"]';
  public datepickerPreviousButtonLocator = '[aria-label="Previous"]';
  public datepickerApplyButtonLocator = '[data-testid="apply-date-range-button"]';
  public datepickerNextButtonLocator = '[aria-label="Next"]';
  public addFilterSearchInputLocator = 'input[placeholder="Search value"]';
  public removeFilterButtonLocator = '[data-testid="remove-filter-button"]';
  public createBoardButtonLocator = '[data-testid="create-board-button"]';
  public expandBoardButtonLocator = '[data-testid="expand-board-button"]';
  public boardActionButtonLocator = '[data-testid="board-action-button"]';
  public adThumbnailLocator = '[data-testid="ad-thumbnail"]:first-of-type';
  public adModalLocator = '[data-testid="ad-modal"]';
  public createBoardReportbuttonLocator = '[data-testid="create-board-report-button"]';
  public createReportbuttonLocator = '[data-testid="create-report-in-board"]';
  public createSubboardbuttonLocator = '[data-testid="create-subboard-in-board"]';
  public createBoardGlobally = '[data-testid="create-board-global"]';
  public modalLabelName = '[data-testid="label"]';
  public untitledBoardLocator = '[aria-label="Untitled board"]';
  public contentItemActionsMenuButtonLocator = '[data-testid="content-item-actions-menu"]';
  public minimizeBreakdownFormLocator = '[data-testid="minimize-breakdown-form"]';

  public renameContentItemLocator = '[data-testid="rename-content-item"]';
  public duplicateContentItemLocator = '[data-testid="duplicate-content-item"]';
  public deleteContentItemLocator = '[data-testid="delete-content-item"]';

  // dynamic locators

  async getReportPipeLocatorByName(reportPipeName: string) {
    if (reportPipeName === reportPipes.impressions) {
      return '[data-group-key="impressions"]';
    } else if (reportPipeName === reportPipes.clicks) {
      return '[data-group-key="clicks"]';
    } else if (reportPipeName === reportPipes.spend) {
      return '[data-group-key="spend"]';
    } else {
      return '';
    }
  }
  async getOpenAdBreakdownModalButtonLocator(addName: string) {
    return `[data-group-key="${addName}"] [data-testid="svg-thumbnail"]`;
  }

  async getAddFilterValueDropdownOptionLocator(buttonName: string) {
    return `//div[contains(@data-key, "${buttonName}")]`;
  }

  async getGroupByDimensionOptionLocator(dimensionName: string) {
    return `//*[text()="${dimensionName}"]/ancestor::section`;
  }

  async getOptionLocator(optionName?: string): Promise<string> {
    // Capitalize the first letter and make all other letters lowercase
    const formattedOptionName = `custom${optionName?.charAt(0).toUpperCase()}${optionName?.slice(1)}`;
    return `//div[(contains(@role, "menuitemradio") or contains(@role, "menuitemcheckbox")) and contains(@data-key, "${formattedOptionName}")]`;
  }

  async getDayOnDatepickerByDate(date: string) {
    return `[aria-label="${date}"]`;
  }

  async getReport_Board_InTableLocatorByName(name: string) {
    if (name === labels.UntitledBoard) {
      return `${this.pageSidebarLocator} [role="row"][aria-label="${name}"]:last-of-type`;
    }
    return `${this.pageSidebarLocator} [role="row"][aria-label="${name}"]`;
  }

  async getGroupByFilterLocatorByValue(dimensionName: string) {
    return `(//div[contains(., "Group by") and contains(., "${dimensionName}")])[last()]`;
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

  async getPublishedReportLocatorByName(reportName: string) {
    return `//h3[text()="${reportName}"]/ancestor::a`;
  }

  async getBreadcrumbLocatorByName(pageName: string) {
    return `//li/a[text()="${pageName}"]`;
  }

  async getReportLocatorByName(reportName: string) {
    return `//div[@data-userflow-id='sidebar-reports-list']//span[text()="${reportName}"]/parent::div/parent::div[1]`;
  }

  async getSubboardLocatorByName(subboardName: string) {
    return `(//div//*[text()="${subboardName}"])[last()]`;
  }

  async getAdAccountLocatorByName(adAccount: string) {
    return `//span[text()="${adAccount}"]/ancestor::div[@role="menuitemcheckbox"]`;
  }
}
