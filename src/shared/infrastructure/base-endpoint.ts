import { BaseApi } from "./base-api";
import type { AxiosResponse } from "axios";

export class BaseEndpoint {
    protected http;
    protected endpointPath: string;

    constructor(baseApi: BaseApi, endpointPath: string) {
        this.http = baseApi.http;
        this.endpointPath = endpointPath;
    }

    getAll<T>(): Promise<AxiosResponse<T>> {
        return this.http.get<T>(this.endpointPath);
    }

    getById<T>(id: string | number): Promise<AxiosResponse<T>> {
        return this.http.get<T>(`${this.endpointPath}/${id}`);
    }

    create<T, R = any>(resource: R): Promise<AxiosResponse<T>> {
        return this.http.post<T>(this.endpointPath, resource);
    }

    update<T, R = any>(id: string | number, resource: R): Promise<AxiosResponse<T>> {
        return this.http.put<T>(`${this.endpointPath}/${id}`, resource);
    }

    delete<T = any>(id: string | number): Promise<AxiosResponse<T>> {
        return this.http.delete<T>(`${this.endpointPath}/${id}`);
    }
}
