import axios from 'axios';

export const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || 'http://localhost:9000',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use((config) => {
  const publishableKey = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY;

  if (publishableKey) {
    config.headers['x-publishable-api-key'] = publishableKey;
  }

  return config;
});


export const axiosOrderClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000",
  headers: {
    Accept: "application/json",
  },
});

axiosOrderClient.interceptors.request.use((config) => {
  const publishableKey = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY;

  if (publishableKey) {
    config.headers["x-publishable-api-key"] = publishableKey;
  }

  delete config.headers["Content-Type"];

  return config;
});