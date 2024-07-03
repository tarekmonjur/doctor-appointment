import { unwrapResult } from '@reduxjs/toolkit';
import React, { useEffect, useState } from 'react';
import { userVerification } from '../store/slices/authSlice';
import { useDispatch } from 'react-redux';
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Verify = () => {
  const dispatch = useDispatch();
  const [message, setMessage] = useState('');
  const notify = (message) => toast(message);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const response = unwrapResult(await dispatch(userVerification()));
      if (response?.data?.data) {
        setMessage(response?.data.data.message ?? '');
      }
      if (response?.data?.data?.statusCode === 200) {
        // After 3 second we will navigate user to profile page..
        setTimeout(() => {
          navigate('/profile');
        }, 3000);
      }
    } catch (_error) {
      notify('Server Error Occured!');
      setMessage('Something wrong!!!');
    }
  };

  useEffect(() => {
    fetchData();

    const handleVisibilityChange = () => {
      // When we come back from gmail web it will be reload..
      if (document.visibilityState === 'visible') {
        // Reload page..
        window.location.reload();
        fetchData();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [dispatch]);

  return (
    <div className="text-center align-center">
      <ToastContainer />
      <h1>Verify Page</h1>
      <p>
        {message ??
          'If you provided valid email then it will be verified via email link.'}
      </p>
    </div>
  );
};

export default Verify;
