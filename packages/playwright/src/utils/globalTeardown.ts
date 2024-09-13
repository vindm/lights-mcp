import { Logger } from "./logger";

async function globalTeardown() {
  Logger.log('Global teardown');
  // Add any teardown tasks here, like clearing a database
}

export default globalTeardown;
