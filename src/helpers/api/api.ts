import { ApiClient } from 'configs/requestConfig';

const Api = {
  get: <T>(url: string, params?: object) => ApiClient.get<T>(url, params),
  post: <T>(url: string, data?: object, options?: object) => ApiClient.post<T>(url, data, options),
  put: <T>(url: string, data?: object, options?: object) => ApiClient.put<T>(url, data, options),
  patch: <T>(url: string, data: object) => ApiClient.patch<T>(url, data),
  delete: <T>(url: string) => ApiClient.delete<T>(url),
};

export default Api;
