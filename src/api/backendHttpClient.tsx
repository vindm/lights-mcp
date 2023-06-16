import axios, {AxiosInstance, AxiosResponse} from "axios";
import backendConfig from "../config/backendConfig.tsx";
import {CognitoUser} from "amazon-cognito-identity-js";

interface Headers {
    [key: string]: string
}

function baseClient(axiosInstance: AxiosInstance, method: "get" | "post" | "put" | "delete", path: string, data: any): Promise<any> {
    console.log(axiosInstance, axiosInstance.defaults.headers.common)
    return axiosInstance[method](`${backendConfig.baseUrl}${path}`, data).then((response: AxiosResponse<any>) => {
        return response.data;
    })
}

function createBackendHttpClient() {
    const axiosInstance = axios.create({})

    function addDefaultHeaders(h: Headers) {
        Object.keys(h).forEach((key: string) => {
            axiosInstance.defaults.headers.common[key] = h[key]
        })
    }

    return {
        get: (path: string) => baseClient(axiosInstance, "get", path, {}),
        post: (path: string, data: any) => baseClient(axiosInstance, "post", path, data),
        put: (path: string, data: any) => baseClient(axiosInstance, "put", path, data),
        delete: (path: string) => baseClient(axiosInstance, "delete", path, {}),
        addAuthentificationHeaders: (cognitoUser: CognitoUser) => {
            if (backendConfig.isProduction) {
                const session = cognitoUser.getSignInUserSession()
                addDefaultHeaders({
                    'cognito-access-token': session?.getAccessToken().getJwtToken() || "",
                    'cognito-id-token': session?.getIdToken().getJwtToken() || "",
                })
            } else {
                addDefaultHeaders({
                    'cognito-sub': cognitoUser?.getUsername() || "",
                })
            }

        }

    }
}

export default createBackendHttpClient()