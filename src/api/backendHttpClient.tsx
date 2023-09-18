import axios, {AxiosInstance, AxiosResponse} from "axios";
import backendConfig from "../config/environmentConfig.tsx";
import {cbWrapper} from "../utils/cbWrapper.tsx";
import cognitoUserPool from "../context/session/cognitoUserPool.tsx";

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

    async function sessionConfig(config){
        const user = cognitoUserPool.getCurrentUser();
        if(!user){
            //location.reload()
            console.log("cognitoUserPool empty", config)
            console.log(cognitoUserPool.getCurrentUser())
            return config;
        }

        let session = await cbWrapper(user!.getSession.bind(user))
        const expireDate = session!.getAccessToken().payload.exp
        const currentTime = Date.now()/1000;
        if(session){
            if(currentTime + 60 > expireDate) {
                const oldRefreshToken = session.getRefreshToken()
                session = await cbWrapper(user!.refreshSession.bind(user, oldRefreshToken))
            }

            if (backendConfig.isProduction) {
                if(session){
                    config.headers['cognito-access-token'] = session.getAccessToken().getJwtToken()
                    config.headers['cognito-id-token'] = session.getIdToken().getJwtToken()
                    return config
                }
            } else {
                config.headers['cognito-sub'] = user.getUsername()
                return config;
            }
        }
        debugger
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