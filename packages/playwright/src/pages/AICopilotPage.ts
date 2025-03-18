import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AICopilotPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // AI Copilot container and header
  public aiCopilotHeaderLocator = '[data-test-id="ask-ai-sidebar-heading"]';
  public aiCopilotReportOpenButtonLocator = '[data-test-id="report-ask-ai"]';

  // Chat messages
  public assistantMessageLocator = '[data-test-id="ask-ai-message-assistant"]';
  public assistantMessageLoadingLocator = '[data-test-id="ask-ai-message-assistant-loading"]';

  // Chat input
  public chatInputLocator = '[data-test-id="ask-ai-input"]';
  public sendButtonLocator = '[data-test-id="ask-ai-send-button"]';

  // Suggestions
  public suggestionLocator = '[data-testid="chat-suggestion"]';

  // Chat history
  public chatHistoryDropdownLocator = '[data-testid="chat-history-dropdown"]';
  public chatHistoryItemLocator = '[data-testid="chat-history-item"]';

  // Action buttons
  public newChatButtonLocator = '[data-testid="new-chat-button"]';
  public closeCopilotButtonLocator = '[data-testid="close-copilot-button"]';

  public askAITabLocator = '[data-testid="ad-creative-insights-switcher-ask-ai"]';
  public aiSuggestionLocator(text: string) {
    return `[data-testid="ai-suggestion"]:has-text("${text}")`;
  }
}
