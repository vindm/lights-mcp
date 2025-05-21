'use client';

import { datadogRum } from '@datadog/browser-rum';
import { config } from '#/src/config';
import { datadogRumConfig } from '#/src/libs/datadog/datadogRumConfig';

if (['production', 'preview'].includes(config.vercelEnv)) {
  datadogRum.init(datadogRumConfig);
}

export default function DatadogInit() {
  // Render nothing - this component is only included so that the init code
  // above will run client-side
  return null;
}
