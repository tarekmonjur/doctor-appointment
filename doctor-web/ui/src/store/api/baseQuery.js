import { useDispatch } from 'react-redux';
import { authRefreshToken, reloadAuth } from '..';
import apiClient from './api';

export const axiosBaseQuery = ({ baseUrl } = { baseUrl: '' }) => {
  return async (
    { url, method, data, params, headers, extraConfig },
    api,
    extraOptions,
  ) => {
    try {
      const state = api.getState();
      const accessToken = state?.authSlice?.user?.access_token ?? '';
      headers = {
        ...headers,
      };
      if (!headers?.['xi-api-key']) {
        url = baseUrl + url;
        headers.Authorization = `bearer ${accessToken}`;
      }
      const result = await apiClient.request({
        url,
        method,
        data,
        params,
        headers,
        ...extraConfig,
      });

      return {
        data: {
          result: result.data,
          headers: result.headers,
          status: result.status,
        },
      };
    } catch (errors) {
      const error = errors;
      console.log('axiosBaseQuery', error);
      if (error?.status === 401) {
        api.dispatch(reloadAuth(true));
        api.dispatch(authRefreshToken());
      }
      return {
        error,
      };
    }
  };
};
