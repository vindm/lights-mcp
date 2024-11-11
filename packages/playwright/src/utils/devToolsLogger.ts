import { Page } from 'playwright';

class DevToolsLogger {
  private devToolsLogs: string[] = [];

  constructor(page: Page) {
    page.on('requestfailed', (request) => {
      // Automatically log failed requests
      const url = request.url();
      const method = request.method();
      const failure = request.failure()?.errorText; // Error details of the failure

      const logMessage = `Request failed - URL: ${url}, Method: ${method}, Error: ${failure}`;
      this.devToolsLogs.push(logMessage); // Store each log message
    });
  }

  getDevToolLogs() {
    return this.devToolsLogs;
  }

  clearLogs() {
    this.devToolsLogs = [];
  }
}

// Export a function to create an instance with a Page instance
export function createDevToolsLogger(page: Page): DevToolsLogger {
  return new DevToolsLogger(page);
}
