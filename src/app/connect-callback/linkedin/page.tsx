import ConnectCallbackPage from '#/src/app/connect-callback/linkedin/callback';
import linkedinLoginConfig from '#/src/config/linkedinLoginConfig';
import axios from 'axios';

const Page = async ({ searchParams }) => {
  let accessToken = '';

  const code = searchParams.code;

  try {
    const response = await axios.post('https://www.linkedin.com/oauth/v2/accessToken', null, {
      params: {
        grant_type: 'authorization_code',
        code: code,
        client_id: linkedinLoginConfig.client_id,
        client_secret: linkedinLoginConfig.client_secret,
        redirect_uri: linkedinLoginConfig.redirect_uri
      },
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });

    accessToken = response.data.access_token;
  } catch (error) {
    return <div>Failed to connect to LinkedIn</div>;
  }

  return <ConnectCallbackPage accessToken={accessToken} />;
};

export default Page;
