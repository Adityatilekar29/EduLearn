
import axios from 'axios';
import { API_URL } from '../Helper/url_helper';

export default function AuthUser() {

    const http = axios.create({
        baseURL: API_URL,
        headers: {
            "Content-Type": "application/json"
        },
    });

    const https = axios.create({
        baseURL: API_URL,
        headers: {
            "Content-Type": "multipart/form-data"
        },
    });

    // Token automatically add
    http.interceptors.request.use((config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    });

    https.interceptors.request.use((config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    });

    // Token expired or unauthorized
    const handleUnauthorized = (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            if (window.location.pathname !== "/login") {
                window.location.href = "/login";
            }
        }

        return Promise.reject(error);
    };

    http.interceptors.response.use(
        (response) => response,
        handleUnauthorized
    );

    https.interceptors.response.use(
        (response) => response,
        handleUnauthorized
    );

    return {
        http,
        https
    };
}
