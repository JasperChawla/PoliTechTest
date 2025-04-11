import axios from 'axios';
import { BACKEND_BASE_URL } from './constants';

const API = axios.create({
    baseURL: BACKEND_BASE_URL
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem('jwt');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default API;
