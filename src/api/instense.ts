// import axios, { AxiosRequestConfig, AxiosError, InternalAxiosRequestConfig } from 'axios';
// import Router from 'next/router';
// import https from 'https';

// const API_KEY = process.env.NEXT_PUBLIC_X_API_KEY;
// const customAgent = new https.Agent({ rejectUnauthorized: false });

// // Create axios instance
// export const customAxios = axios.create({
//     httpsAgent: customAgent,
//     headers: {
//         Accept: 'application/json',
//         // Uncomment if you use an API key
//         // 'x-api-key': API_KEY || '',
//     },
// });

// // RESPONSE INTERCEPTOR
// customAxios.interceptors.response.use(
//     (response) => response,
//     (error: AxiosError) => {
//         if (error.response?.status === 403) {
//             localStorage.removeItem('accessToken');
//             Router.push('/authentication/login');
//         }
//         return Promise.reject(error);
//     }
// );

// // REQUEST INTERCEPTOR

// customAxios.interceptors.request.use(
//     async (config: InternalAxiosRequestConfig) => {
//       const token = localStorage.getItem('accessToken');
//       if (token && config.headers) {
//         config.headers.Authorization = `Bearer ${token}`;
//       }
//       return config;
//     },
//     (error: AxiosError) => {
//       return Promise.reject(error);
//     }
//   );
import axios, { AxiosError } from 'axios';
import https from 'https';

const customAgent = new https.Agent({ rejectUnauthorized: false });

export const customAxios = axios.create({
  httpsAgent: customAgent,
  withCredentials: true,
  headers: {
    Accept: 'application/json',
  },
});

// No Router.push here — SSR-safe error passthrough
customAxios.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 403 || error.response?.status === 401) {
      // ❌ No redirection here in SSR
      // ✅ You handle redirection in the calling Server Component or Route Handler
      console.warn('Unauthorized request on server.');
    }
    return Promise.reject(error);
  }
);

