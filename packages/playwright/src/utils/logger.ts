class Logger {
  private logs: string[] = [];

  log(message: string) {
    this.logs.push(message);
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
