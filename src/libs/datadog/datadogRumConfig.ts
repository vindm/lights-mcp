import { RumInitConfiguration } from '@datadog/browser-rum';
import { config } from '#/src/config';

export const datadogRumConfig: RumInitConfiguration = {
  applicationId: 'b58fdc39-2c31-45cd-9d42-8bfad8d16e3f',
  clientToken: 'pub8702a6b15667fa764a6d7ece9d140c62',
  site: 'us3.datadoghq.com',
  service: config.ddService,
  env: config.vercelEnv,
  version: config.appVersion,
  sessionSampleRate: 100,
  sessionReplaySampleRate: 100,
  trackUserInteractions: true,
  trackResources: true,
  trackLongTasks: true,
  defaultPrivacyLevel: 'mask-user-input'
};
