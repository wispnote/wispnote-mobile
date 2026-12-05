import { InternalAxiosRequestConfig } from 'axios';

export type TRetriableRequestConfig = InternalAxiosRequestConfig & { alreadyRetried?: boolean };

export type TSessionExpiredListener = () => void;
