import { Page, expect } from '@playwright/test';
import { BaseSteps } from './BaseSteps';
import { AICopilotPage } from '../pages/AICopilotPage';
import { BasePage } from '../pages/BasePage';
import { buttons } from '../utils/enum/buttons';
import { Logger } from '../utils/logger';

export class AICopilotSteps extends BaseSteps {
  protected aiCopilotPage: AICopilotPage;

  constructor(page: Page) {
    super(page);
    this.aiCopilotPage = new AICopilotPage(page);
  }

  /**
   * Opens the AI Copilot in the current report
   */
  async openAICopilot() {
    Logger.log('Opening AI Copilot');
    const askAiButton = this.page.locator(this.aiCopilotPage.aiCopilotReportOpenButtonLocator);
    await askAiButton.click();
  }

  /**
   * Verifies that the AI Copilot is open
   */
  async verifyAICopilotIsOpen() {
    Logger.log('Verifying AI Copilot is open');
    await this.UIElementByLocatorShouldBeDisplayed(
      this.page.locator(this.aiCopilotPage.aiCopilotHeaderLocator)
    );
  }

  /**
   * Sends a message to the AI Copilot
   * @param message The message to send
   */
  async sendMessageToAICopilot(message: string) {
    Logger.log(`Sending message to AI Copilot: ${message}`);
    await this.page.fill(this.aiCopilotPage.chatInputLocator, message);
    await this.page.press(this.aiCopilotPage.chatInputLocator, 'Enter');
    await BaseSteps.waitForMiliseconds(1000);
  }

  /**
   * Verifies that the AI Copilot has responded to a message
   */
  async verifyAICopilotResponse(timeout = 60000) {
    Logger.log('Verifying AI Copilot response');
    await this.page.waitForSelector(this.aiCopilotPage.assistantMessageLoadingLocator, {
      state: 'visible',
      timeout: 30000
    });
    await this.page.waitForSelector(this.aiCopilotPage.assistantMessageLocator, {
      state: 'visible',
      timeout
    });

    // Verify that the assistant message contains text
    const assistantMessage = await this.page
      .locator(this.aiCopilotPage.assistantMessageLocator)
      .first();
    const messageText = await assistantMessage.textContent();
    expect(messageText?.length).toBeGreaterThan(0);
    // Verify that the response doesn't contain error messages
    const errorText = 'something went wrong';
    expect(messageText?.toLowerCase()).not.toContain(errorText.toLowerCase());
  }

  /**
   * Selects a suggestion from the AI Copilot
   * @param index The index of the suggestion to select (default: 0)
   */
  async selectAICopilotSuggestion(index = 0) {
    Logger.log(`Selecting AI Copilot suggestion at index ${index}`);
    const suggestions = this.page.locator(this.aiCopilotPage.suggestionLocator);
    const count = await suggestions.count();
    expect(count).toBeGreaterThan(0);

    if (index >= count) {
      throw new Error(`Suggestion index ${index} is out of bounds (count: ${count})`);
    }

    await suggestions.nth(index).click();
    await BaseSteps.waitForMiliseconds(1000);
  }

  /**
   * Starts a new chat in the AI Copilot
   */
  async startNewChat() {
    Logger.log('Starting a new chat in AI Copilot');
    await this.clickOnUIButton(buttons.NewChat);
    await BaseSteps.waitForMiliseconds(1000);
  }

  /**
   * Verifies that a new chat has been started
   */
  async verifyNewChatStarted() {
    Logger.log('Verifying new chat started');
    // Check that the chat container is empty or contains only suggestions
    const messages = this.page.locator(this.aiCopilotPage.userMessageLocator);
    const count = await messages.count();
    expect(count).toBe(0);

    // Verify that suggestions are displayed
    const suggestions = this.page.locator(this.aiCopilotPage.suggestionLocator);
    const suggestionsCount = await suggestions.count();
    expect(suggestionsCount).toBeGreaterThan(0);
  }

  /**
   * Opens the chat history dropdown
   */
  async openChatHistory() {
    Logger.log('Opening chat history');
    await this.clickOnUIButton(buttons.ChatHistory);
    await BaseSteps.waitForMiliseconds(1000);
  }

  /**
   * Selects a chat from the history
   * @param index The index of the chat to select
   */
  async selectChatFromHistory(index: number) {
    Logger.log(`Selecting chat from history at index ${index}`);
    const chatItems = this.page.locator(this.aiCopilotPage.chatHistoryItemLocator);
    const count = await chatItems.count();
    expect(count).toBeGreaterThan(index);

    await chatItems.nth(index).click();
    await BaseSteps.waitForMiliseconds(1000);
  }

  /**
   * Verifies that a specific chat is selected
   * @param expectedMessage The expected message in the selected chat
   */
  async verifyChatSelected(expectedMessage: string) {
    Logger.log(`Verifying chat with message "${expectedMessage}" is selected`);
    const userMessages = this.page.locator(this.aiCopilotPage.userMessageLocator);
    let found = false;

    const count = await userMessages.count();
    for (let i = 0; i < count; i++) {
      const messageText = await userMessages.nth(i).textContent();
      if (messageText?.includes(expectedMessage)) {
        found = true;
        break;
      }
    }

    expect(found).toBe(true);
  }

  /**
   * Clicks on the Ask AI tab in the ad modal
   */
  async clickOnAskAITab() {
    Logger.log('Clicking on Ask AI tab');
    await this.page.click(this.aiCopilotPage.askAITabLocator);
  }

  /**
   * Clicks on a specific AI suggestion
   * @param suggestionText The text of the suggestion to click
   */
  async clickOnAISuggestion(suggestionText: string) {
    Logger.log(`Clicking on AI suggestion: ${suggestionText}`);
    const suggestionLocator = this.page.locator(
      this.aiCopilotPage.aiSuggestionLocator(suggestionText)
    );
    await suggestionLocator.click();
  }
}
