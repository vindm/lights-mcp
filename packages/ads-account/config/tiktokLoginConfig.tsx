import { config } from '#/src/config';

export default {
  app_id: config.tiktokAppId,
  scope: '',
  redirect_uri: config.tiktokRedirectUri,
  client_secret: config.tiktokAppSecret
};
