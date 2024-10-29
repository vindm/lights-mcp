import { Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { BasePage } from '../pages/BasePage';
import { Logger } from '../utils/logger';

export class UserFlowSteps extends BaseSteps {
  protected basePage: BasePage;
  constructor(page: Page) {
    super(page);
    this.basePage = new BasePage(page);
  }

  // interractions
  async clickOnUserflowButton(buttonName: string) {
    Logger.log(`Clicking on Iframe UI button '${buttonName}'`);
    await BaseSteps.waitForMiliseconds(2000);
    try {
      await BaseSteps.forceWaitFor(async () => {
        const iframeLocator = this.page.frameLocator(this.basePage.userFlowPBubbleIframe);
        const buttonLocator = await this.basePage.getUiElementLocator(buttonName);
        const locatorInIframe = iframeLocator.locator(buttonLocator);
        const isVisible = await locatorInIframe.isVisible();
        if (isVisible) {
          await locatorInIframe.click();
        }
        return isVisible;
      });
    } catch (error) {
      throw new Error(`${error}\n\tButton with name '${buttonName}' was not visible on Iframe`);
    }
  }

  // verifications

  async userFlowToolTipShouldBeDisplayed(
    tooltipTitle: string,
    tooltipContent: string,
    displayed = true
  ) {
    Logger.log(`Tooltip '${tooltipTitle}' should be displayed: ${displayed}`);
    await BaseSteps.waitForMiliseconds(200);
    try {
      await BaseSteps.forceWaitFor(async () => {
        const iframeLocator = this.page.frameLocator(this.basePage.userFlowPBubbleIframe);
        const tooltipTitleLocator = iframeLocator.locator(
          await this.basePage.getUiElementLocator(tooltipTitle)
        );
        const tooltipContentLocator = iframeLocator.locator(
          await this.basePage.getUiElementLocator(tooltipContent)
        );
        const isVisible =
          (await tooltipTitleLocator.isVisible()) && (await tooltipContentLocator.isVisible());

        if (isVisible === displayed) {
          await BaseSteps.waitForMiliseconds(200);
        }
        return isVisible === displayed;
      });
    } catch (error) {
      throw new Error(
        `${error}\n\tTooltip with title '${tooltipTitle}' \n\tand with content: \n\t${tooltipContent} \n\tshould be ${displayed ? 'visible' : 'hidden'}`
      );
    }
  }
}
