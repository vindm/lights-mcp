import axios, {AxiosInstance, AxiosResponse, InternalAxiosRequestConfig} from "axios";
import backendConfig from "../config/environmentConfig";
import {Auth} from "aws-amplify";

interface Headers {
    [key: string]: string
}

function baseClient(axiosInstance: AxiosInstance, method: "get" | "post" | "put" | "delete", path: string, data: any): Promise<any> {
    return axiosInstance[method](`${backendConfig.backendBaseUrl}${path}`, data).then((response: AxiosResponse<any>) => {
        return response.data;
    })
}

interface SessionConfigConfig {
    headers: {
        [key: string]: string;
    };
}

function createBackendHttpClient() {
    const axiosInstance = axios.create({})

    async function sessionConfig(config: InternalAxiosRequestConfig<any>): Promise<InternalAxiosRequestConfig<any>> {
        try {
            const session = await Auth.currentSession()
            if (session) {
                if (backendConfig.isProduction) {
                    if (session) {
                        config.headers['cognito-access-token'] = session.getAccessToken().getJwtToken()
                        config.headers['cognito-id-token'] = session.getIdToken().getJwtToken()
                        return config
                    }
                } else {
                    const user = await Auth.currentUserInfo()
                    config.headers['cognito-sub'] = user.attributes.sub
                    return config;
                }
            }
        } catch (e) {
            return config
        }
        return config
    }

    const sessionInterceptorId = axiosInstance.interceptors.request.use(sessionConfig)

    return {
        get<V = any>(path: string): Promise<V> {
            return baseClient(axiosInstance, "get", path, {});
        }, post<V = any>(path: string, data: any): Promise<V> {
            return baseClient(axiosInstance, "post", path, data);
        }, put<V = any>(path: string, data: any): Promise<V> {
            return baseClient(axiosInstance, "put", path, data);
        }, del<V = any>(path: string): Promise<V> {
            return baseClient(axiosInstance, "delete", path, {});
        },logout(){
            axiosInstance.interceptors.request.eject(sessionInterceptorId);
        }

    }
}

export default createBackendHttpClient()