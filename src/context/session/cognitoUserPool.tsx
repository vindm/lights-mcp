import {CognitoUserPool, CookieStorage} from "amazon-cognito-identity-js";
import awsCognitoConfig from "../../config/awsCognitoConfig.tsx";

export default new CognitoUserPool({
    UserPoolId: awsCognitoConfig.UserPoolId,
    ClientId: awsCognitoConfig.ClientId,
    Storage: new CookieStorage(awsCognitoConfig.cookieStorageConfig) // Subdomains are included
})
