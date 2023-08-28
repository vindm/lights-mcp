import axios, {AxiosInstance, AxiosResponse} from "axios";
import backendConfig from "../config/environmentConfig.tsx";
import {CognitoUser} from "amazon-cognito-identity-js";

interface Headers {
    [key: string]: string
}

function baseClient(axiosInstance: AxiosInstance, method: "get" | "post" | "put" | "delete", path: string, data: any): Promise<any> {
    return axiosInstance[method](`${backendConfig.backendBaseUrl}${path}`, data).then((response: AxiosResponse<any>) => {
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
        get<V = any>(path: string): Promise<V> {
            return baseClient(axiosInstance, "get", path, {});
        }, post<V = any>(path: string, data: any): Promise<V> {
            return baseClient(axiosInstance, "post", path, data);
        }, put<V = any>(path: string, data: any): Promise<V> {
            return baseClient(axiosInstance, "put", path, data);
        }, del<V = any>(path: string): Promise<V> {
            return baseClient(axiosInstance, "delete", path, {});
        }, addAuthentificationHeaders: (cognitoUser: CognitoUser) => {
            console.log(cognitoUser.getSignInUserSession())
            console.log(cognitoUser.getSignInUserSession()?.getAccessToken())
            debugger;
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