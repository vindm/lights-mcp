import axios, {AxiosInstance, AxiosResponse} from "axios";

interface Headers {
    [key: string]: string
}

function baseClient(axiosInstance: AxiosInstance, method: "get" | "post" | "put" | "delete", path: string, data: any): Promise<any> {
    return axiosInstance[method](`/api${path}`, data).then((response: AxiosResponse<any>) => {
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
            //axiosInstance.interceptors.request.eject(sessionInterceptorId);
        }

    }
}

export default createBackendHttpClient()