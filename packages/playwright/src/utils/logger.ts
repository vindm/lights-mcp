class Logger {
  private logs: string[] = [];

  log(message: string) {
    if (process.env.CI) {
      // If running in GitLab CI/CD
      this.logs.push(message);
    } else {
      // If running locally
      console.log(message);
    }
  }

  printLogs() {
    console.log(this.logs.join('\n'));
  }

  clearLogs() {
    this.logs = [];
  }
}

const loggerInstance = new Logger();
export { loggerInstance as Logger };