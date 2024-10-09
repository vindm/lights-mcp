import fbLoginConfig from '#/packages/ads-account/config/fbLoginConfig';

declare const FB: any;
export const fbLogin = () => {
  return new Promise((res, rej) =>
    FB.login(
      (resp: any) => {
        if (resp.status === 'connected') {
          res(resp);
        } else {
          rej(resp);
        }
      },
      { scope: fbLoginConfig.scope }
    )
  );
};
