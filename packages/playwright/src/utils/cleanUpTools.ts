import { Page } from 'playwright';
import { config } from './config';
import { Logger } from './logger';
import { ReportsSteps } from '../steps/BoardsReportsSteps';
import { CustomDimensionsSteps } from '../steps/CustomDimensionsSteps';
import { LoginSteps } from '../steps/LoginSteps';
import { SettingsAndMembersSteps } from '../steps/SettingsAndMembersSteps';
import { buttons } from './enum/buttons';
import { labels } from './enum/labels';
import { loadingSpinnerValues } from './enum/loadingSpinnerValues';
import { BaseSteps } from '../steps/BaseSteps';

export async function cleanUpCustomDimensions(
  page: Page,
  loginSteps: LoginSteps,
  settingsAndMembersSteps: SettingsAndMembersSteps,
  customDimensionsSteps: CustomDimensionsSteps,
  customDimensionsArray: [string, string][]
) {
  Logger.log(`Starting cleanup process`);
  if (config.previewURL !== page.url()) {
    await page.goto(config.previewURL);
  }
  await loginSteps.shouldHaveLabel(labels.Home);
  await loginSteps.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
  await BaseSteps.waitForMiliseconds(1000);
  await loginSteps.openSettingsAndMembersPage();
  await settingsAndMembersSteps.shouldHaveLabelOnModal(labels.Members);
  await settingsAndMembersSteps.clickOnUIElement(buttons.CustomDimensions);

  Logger.log(`\tItems stored in array:`);
  customDimensionsArray.forEach(([name, desc]) => {
    Logger.log(`\t\t${name} ${desc}`);
  });

  Logger.log(`-\t-\t-\t-\t-\t-\t-\t-\t`);
  for (let i = customDimensionsArray.length - 1; i >= 0; i--) {
    const [customDimensionName, customDimensionDesc] = customDimensionsArray[i];
    if (
      await customDimensionsSteps.checkIfCustomDimensionIsDisplayedInTable(
        customDimensionName,
        customDimensionDesc
      )
    ) {
      await customDimensionsSteps.deleteCustomDimension(customDimensionName);
      await customDimensionsSteps.checkIfCustomDimensionIsDisplayedInTable(
        customDimensionName,
        customDimensionDesc,
        false
      );
      Logger.log(`\t\tdeleted: ${customDimensionName} ${customDimensionDesc}`);
    }
    customDimensionsArray.splice(i, 1);
  }

  Logger.log(`Cleanup process completed`);
  Logger.log(`\n++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++`);
}

export async function cleanUpBoards(
  page: Page,
  loginSteps: LoginSteps,
  reportsSteps: ReportsSteps,
  boardsArray: string[]
) {
  Logger.log(`Starting boards cleanup process`);
  if (config.previewURL !== page.url()) {
    await page.goto(config.previewURL, { timeout: 100000 });
  }
  await loginSteps.shouldHaveLabel(labels.Home);
  await loginSteps.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
  await BaseSteps.waitForMiliseconds(1000);
  Logger.log(`\tItems stored in boards array:`);
  boardsArray.forEach((name) => {
    Logger.log(`\t\t${name}`);
  });
  Logger.log(`-\t-\t-\t-\t-\t-\t-\t-\t`);
  for (let i = boardsArray.length - 1; i >= 0; i--) {
    const boardName = boardsArray[i];
    if (await reportsSteps.checkIfBoardIsDisplayedInTable(boardName)) {
      await reportsSteps.deleteBoard(boardName);
      await reportsSteps.checkNotificationIsDisplayedAndCloseIt(`Board ${boardName} deleted`);
      boardsArray.splice(i, 1);
    }
  }
}

export async function cleanUpUntitledBoards(
  page: Page,
  loginSteps: LoginSteps,
  reportsSteps: ReportsSteps
) {
  Logger.log(`Starting untitled boards cleanup process`);
  if (config.previewURL !== page.url()) {
    await page.goto(config.previewURL);
  }
  await loginSteps.shouldHaveLabel(labels.Home);
  await loginSteps.waitUntilLoadingSpinnerIsDisplayed(loadingSpinnerValues.sideBar, false);
  await BaseSteps.waitForMiliseconds(1000);
  const untitledBoardsArray = await reportsSteps.getArrayOfUntitledBoards();
  Logger.log(`\tItems stored in untitled array: ${untitledBoardsArray.length}`);
  Logger.log(`-\t-\t-\t-\t-\t-\t-\t-\t`);
  for (let i = untitledBoardsArray.length - 1; i >= 0; i--) {
    const untitledBoard = untitledBoardsArray[i];
    await reportsSteps.deleteItemInSidebarByLocator(untitledBoard);
    await reportsSteps.checkNotificationIsDisplayedAndCloseIt(`Board  deleted`);
    untitledBoardsArray.splice(i, 1);
  }
}
