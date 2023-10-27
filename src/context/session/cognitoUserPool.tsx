import {CognitoUserPool, CookieStorage} from "amazon-cognito-identity-js";
import awsCognitoConfig from "../../config/awsCognitoConfig";
import amplifyConfig from "#/src/config/amplifyConfig";

export default new CognitoUserPool({
    UserPoolId: awsCognitoConfig.UserPoolId,
    ClientId: awsCognitoConfig.ClientId,
    Storage: new CookieStorage(amplifyConfig.cookieStorage) // Subdomains are included
})
