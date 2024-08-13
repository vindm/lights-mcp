import fbLoginConfig from '#/src/config/fbLoginConfig';
import { fbLogin } from '../loginToFacebook';

declare const global: any;

describe('fbLogin', () => {
  beforeEach(() => {
    global.FB = {
      login: jest.fn()
    };
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('should resolve when login is successful', async () => {
    const response = { status: 'connected' };
    global.FB.login.mockImplementation((callback: any) => callback(response));

    await expect(fbLogin()).resolves.toEqual(response);
    expect(global.FB.login).toHaveBeenCalledWith(expect.any(Function), {
      scope: fbLoginConfig.scope
    });
  });

  it('should reject when login is unsuccessful', async () => {
    const response = { status: 'not_authorized' };
    global.FB.login.mockImplementation((callback: any) => callback(response));

    await expect(fbLogin()).rejects.toEqual(response);
    expect(global.FB.login).toHaveBeenCalledWith(expect.any(Function), {
      scope: fbLoginConfig.scope
    });
  });

  it('should reject when login fails', async () => {
    const response = { status: 'unknown' };
    global.FB.login.mockImplementation((callback: any) => callback(response));

    await expect(fbLogin()).rejects.toEqual(response);
    expect(global.FB.login).toHaveBeenCalledWith(expect.any(Function), {
      scope: fbLoginConfig.scope
    });
  });
});
