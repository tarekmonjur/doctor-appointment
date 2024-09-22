import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '../api/baseQuery';
import { AlertNotification } from './../../components/AlertNotification';

export const ServiceSlice = createApi({
  reducerPath: 'serviceSlice',
  baseQuery: axiosBaseQuery({
    baseUrl: '',
  }),
  tagTypes: ['Service'],
  endpoints(build) {
    return {
      // region GET ALL SERVICES
      getAllServices: build.query({
        query: (query) => {
          return {
            url: `/service`,
            method: 'get',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            params: query,
          };
        },
        transformResponse: async (response) => {
          return response?.data;
        },
        transformErrorResponse: (response) => {
          const error = response?.error;
          AlertNotification({
            title: response.message,
            textBody: error?.message || error,
            variant: 'toast',
            type: 'danger',
          });
          return response;
        },
        forceRefetch({ currentArg, previousArg }) {
          return currentArg !== previousArg;
        },
        providesTags: ['Service'],
      }),
    };
  },
});

export const { useGetAllServicesQuery } = ServiceSlice;
