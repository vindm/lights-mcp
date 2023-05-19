import axios, {AxiosResponse} from "axios";
import backendConfig from "./backendConfig.tsx";
function baseClient(method: "get"|"post"|"put"|"delete", path: string, data: any): Promise<any>{
    return axios[method](`${backendConfig.baseUrl}${path}`, data).then((response: AxiosResponse<any>) => {
        return response.data;
    })
}
export default {
    get: (path: string) => baseClient("get", path, {}),
    post: (path: string, data: any) => baseClient("post", path, data),
    put: (path: string, data: any) => baseClient("put", path, data),
    delete: (path: string) => baseClient("delete", path, {})
}