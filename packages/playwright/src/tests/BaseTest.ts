import { test as baseTest } from '@playwright/test';

type BaseTestFixtures = {
  // Define any fixtures here if needed
};

const test = baseTest.extend<BaseTestFixtures>({});

export { test };
export const expect = test.expect;
