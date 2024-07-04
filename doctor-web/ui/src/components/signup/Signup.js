import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Signup.css';
import signupBackground from '../../assets/images/doc_image.jpg'; // Ensure the image exists
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGoogle, faApple } from '@fortawesome/free-brands-svg-icons';
import { useDispatch, useSelector } from 'react-redux';
import { unwrapResult } from '@reduxjs/toolkit';
import { authSignup, userVerification } from '../../store/slices/authSlice';
import {
  auth,
  googleProvider,
  signInWithPopup,
  appleProvider,
  signInWithCustomToken,
  sendEmailVerification,
} from '../../firebaseConfig';
import { authLogin } from '../../store/slices/authSlice';

const Signup = () => {
  const dispatch = useDispatch();
  const [user, setUser] = useState({
    name: '',
    email: '',
    password: '',
  });
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const navigate = useNavigate();

  // useEffect(() => {
  //   if (isAuthenticated) {
  //     navigate('/profile');
  //   }
  // }, [isAuthenticated]);

  const [role] = useState('doctor');
  const [googleToken, setGoogleToken] = useState(null);

  const [formValidation, setFormValidation] = useState({
    errors: {},
    message: '',
    loading: false,
    valid: true,
  });

  const handleChange = (field, event) => {
    setUser({
      ...user,
      [field]: event.target.value,
    });
  };

  const handleValidation = () => {
    const errors = {};
    let valid = true;

    if (!user.name.trim()) {
      errors.name = 'Name is required';
      valid = false;
    }
    if (!user.email.trim()) {
      errors.email = 'Email is required';
      valid = false;
    }
    if (!user.password.trim()) {
      errors.password = 'Password is required';
      valid = false;
    }

    return { valid, errors };
  };

  const notify = (message) => toast(message);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { valid, errors } = handleValidation();

    if (!valid) {
      setFormValidation({
        ...formValidation,
        errors,
        loading: false,
        valid,
      });
      return;
    }

    try {
      setFormValidation({
        ...formValidation,
        errors: {},
        message: '',
        loading: true,
      });
      const response = unwrapResult(
        await dispatch(authSignup({ ...user, role })),
      );
      if (response.statusCode === 201) {
        setFormValidation({
          ...formValidation,
          errors: {},
          message: '',
          loading: false,
        });
        notify(response.message);
        setUser({
          name: '',
          email: '',
          password: '',
        });

        if (response?.data?.idToken) {
          const singInToken = await signInWithCustomToken(
            auth,
            response?.data?.idToken,
          );

          if (singInToken?.user) {
            try {
              await sendEmailVerification(singInToken.user);
              notify('Check your Email to verify!');
            } catch (error) {
              notify('Failed to Sending Email!');
            }

            // Store Token for Local storage..
            localStorage.setItem('accessToken', singInToken?.user?.accessToken);
            navigate('/verify');
          }
        }
      }
    } catch (err) {
      const error = err;
      const message = error?.status === 429 ? error.message : '';
      const errorMsg = message ? `${message}, ${error.error}` : error.error;
      console.log('Signup failed: ', error);
      setFormValidation({
        ...formValidation,
        errors: {},
        message: errorMsg ?? 'Signup failed',
        loading: false,
      });
    }
  };

  const handleGoogleSignIn = async (e) => {
    e.preventDefault();
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const token = await result.user.getIdToken();

      const response = unwrapResult(
        await dispatch(authLogin({ token, role, provider: 'google' })),
      );

      if (response.statusCode === 200) {
        if (response?.data?.idToken) {
          const singInToken = await signInWithCustomToken(
            auth,
            response?.data?.idToken,
          );
          if (singInToken?.user) {
            // Store Token for Local storage..
            localStorage.setItem('accessToken', singInToken?.user?.accessToken);
            notify(response.message);
            navigate('/profile', { replace: true });
          }
        }
      }
    } catch (error) {
      notify('Google sign-in failed');
      console.error(error);
    }
  };

  const AppleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, appleProvider);
      console.log(result.user); // User is signed in
    } catch (error) {
      console.error(error); // Handle errors here
    }
  };

  return (
    <div className="signup-container">
      <div className="container-fluid">
        <div className="row no-gutters">
          <div className="col-lg-6 d-none d-lg-flex signup-image-container">
            <div
              className="signup-image"
              style={{ backgroundImage: `url(${signupBackground})` }}
            ></div>
          </div>
          <div className="col-lg-6 d-flex align-items-center justify-content-center">
            <div className="signup-form">
              <ToastContainer />
              <h1 className="text-center">Signup</h1>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    onChange={(e) => handleChange('name', e)}
                  />
                  {formValidation.errors.name && (
                    <small className="text-danger">
                      {formValidation.errors.name}
                    </small>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    onChange={(e) => handleChange('email', e)}
                  />
                  {formValidation.errors.email && (
                    <small className="text-danger">
                      {formValidation.errors.email}
                    </small>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    name="password"
                    onChange={(e) => handleChange('password', e)}
                  />
                  {formValidation.errors.password && (
                    <small className="text-danger">
                      {formValidation.errors.password}
                    </small>
                  )}
                </div>
                <button
                  disabled={formValidation.loading}
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  {formValidation.loading ? 'Loading...' : 'Signup'}
                </button>
              </form>
              <div className="text-center mt-3">
                <span>Already have an account? </span>
                <Link to="/login">Login</Link>
              </div>
              <div className="alternative-login mt-3">
                <button
                  className="btn btn-light mr-2"
                  onClick={handleGoogleSignIn}
                >
                  <FontAwesomeIcon icon={faGoogle} />
                </button>
                <button className="btn btn-light" onClick={AppleSignIn}>
                  <FontAwesomeIcon icon={faApple} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
