import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL;

export class BaseApi {
    private httpInstance;

    constructor() {
        this.httpInstance = axios.create({
            baseURL: baseURL,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
        });

        this.httpInstance.interceptors.request.use((config) => {
            const token = localStorage.getItem('token');
            if (token && config.headers) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        }, (error) => {
            return Promise.reject(error);
        });
    }

    get http() {
        return this.httpInstance;
    }
}
