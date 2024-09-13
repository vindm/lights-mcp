import { Logger } from './logger';

async function globalSetup() {
  Logger.log('Global setup');
}

export default globalSetup;
