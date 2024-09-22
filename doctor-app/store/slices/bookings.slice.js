import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '../api/baseQuery';
import { AlertNotification } from './../../components/AlertNotification';

export const BookingsSlice = createApi({
  reducerPath: 'bookingsSlice',
  baseQuery: axiosBaseQuery({
    baseUrl: '',
  }),
  tagTypes: ['Bookings'],
  endpoints(build) {
    return {
      getBookings: build.query({
        query: (query) => {
          return {
            url: `/bookings`,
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
        providesTags: ['Bookings'],
      }),
      updateBooking: build.mutation({
        query: (payload) => {
          return {
            url: `/bookings/${payload?.id}`,
            method: 'put',
            headers: {
              accept: 'application/json',
              'Content-Type': 'application/json',
            },
            data: payload?.data,
          };
        },
        transformResponse: async (response) => {
          AlertNotification({
            title: 'Update Success',
            textBody: 'Your booking successfully updated',
            variant: 'toast',
            type: 'success',
          });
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
        invalidatesTags: ['Bookings'],
      }),
    };
  },
});

export const { useGetBookingsQuery, useUpdateBookingMutation } = BookingsSlice;
