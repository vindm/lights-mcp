import { config } from '#/src/config';

export default {
  client_id: config.linkedinClientId,
  scope: 'r_ads_reporting r_organization_social r_ads r_basicprofile',
  redirect_uri: config.linkedinRedirectUri,
  client_secret: config.linkedinClientSecret
};
