import { Page } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { BasePage } from '../pages/BasePage';
import { config } from '../utils/config';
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
        const buttonLocator = await this.basePage.getUiButtonLocator(buttonName);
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
    const timeout = config.defaultActionTimeout;
    const delay = 500;

    for (let timeWaited = 0; timeWaited < timeout; timeWaited += delay) {
      const iframeLocator = this.page.frameLocator(this.basePage.userFlowPBubbleIframe);
      const tooltipTitleLocator = iframeLocator.locator(
        await this.basePage.getUiButtonLocator(tooltipTitle)
      );
      const tooltipContentLocator = iframeLocator.locator(
        await this.basePage.getUiButtonLocator(tooltipContent)
      );
      const isVisible =
        (await tooltipTitleLocator.isVisible()) && (await tooltipContentLocator.isVisible());

      if (isVisible === displayed) {
        await BaseSteps.waitForMiliseconds(200);
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
    throw new Error(
      `Tooltip with title '${tooltipTitle}' \n\tand with content: \n\t${tooltipContent} \n\tshouldBe${displayed ? 'visible' : 'hidden'} within ${timeout / 1000} seconds`
    );
  }
}
