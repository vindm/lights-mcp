import type { Config } from 'jest';
import nextJest from 'next/jest.js';

const createJestConfig = nextJest({
  dir: './'
});

const esModules = ['d3-format', 'cliui', 'wrap-ansi', 'msw', '@mswjs'];

const config: Config = {
  coverageProvider: 'v8',
  collectCoverageFrom: ['<rootDir>/src/**/*.{ts,tsx}', '<rootDir>/packages/ui/**/*.{ts,tsx}'],
  coveragePathIgnorePatterns: [
    '.storybook',
    '.stories.(jsx|js|tsx|ts)',
    'src/utils/styles/',
    'src/utils/story-utils/',
    'jest.test.js',
    '.scripts/*.sh'
  ],
  coverageReporters: ['html', 'text', 'text-summary', 'cobertura'],
  testEnvironment: './jsdom-env.ts',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testPathIgnorePatterns: ['<rootDir>/packages/playwright/'],
  transformIgnorePatterns: [`/node_modules/(?!(${esModules.join('|')})/)`],
  cacheDirectory: '<rootDir>/.jest-cache',
  // jest can't read modern package.json "exports" properly, so we manually map the import paths to actual file locations.
  moduleNameMapper: {
    '^msw/node$': '<rootDir>/node_modules/msw/lib/node/index.js',
    '^@mswjs/interceptors/ClientRequest$':
      '<rootDir>/node_modules/@mswjs/interceptors/lib/node/interceptors/ClientRequest/index.js',
    '^@mswjs/interceptors/fetch$':
      '<rootDir>/node_modules/@mswjs/interceptors/lib/browser/interceptors/fetch/index.js'
  }
};

export default async () => ({
  ...(await createJestConfig(config)()),
  /**
   * Swiper uses ECMAScript Modules (ESM) and Jest provides some experimental support for it
   * but "node_modules" are not transpiled by next/jest yet.
   *
   * @link https://github.com/vercel/next.js/issues/36077#issuecomment-1096698456
   * @link https://jestjs.io/docs/ecmascript-modules
   */
  transformIgnorePatterns: [`<rootDir>/node_modules/(?!${esModules.join('|')})/`]
});
