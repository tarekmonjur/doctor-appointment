import React, { useEffect, useState } from 'react';
import './Login.css';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import loginBackground from '../../assets/images/doc_image.jpg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGoogle, faApple } from '@fortawesome/free-brands-svg-icons';
import 'bootstrap/dist/css/bootstrap.min.css';
import {
  auth,
  googleProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  signInWithCustomToken,
} from '../../firebaseConfig';
import { unwrapResult } from '@reduxjs/toolkit';
import { authLogin } from '../../store/slices/authSlice';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: '',
    password: '',
  });

  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/profile');
    }
  }, [isAuthenticated, navigate]);

  const [formValidation, setFormValidation] = useState({
    errors: {},
    message: '',
    loading: false,
    valid: true,
  });

  const [role] = useState('doctor');
  const [googleToken, setGoogleToken] = useState(null);

  const notify = (message) => toast(message);

  const handleValidation = () => {
    const errors = {};
    let valid = true;

    if (!user.email.trim()) {
      errors.email = 'email is required';
      valid = false;
    }
    // if (!user.email.trim()) {
    //   errors.email = 'Email is required';
    //   valid = false;
    // }
    if (!user.password.trim()) {
      errors.password = 'Password is required';
      valid = false;
    }

    return { valid, errors };
  };

  const handleChange = (field, event) => {
    setUser({
      ...user,
      [field]: event.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // dispatch(userLogin(user, role));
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

      const userCredential = await signInWithEmailAndPassword(
        auth,
        user.email,
        user.password,
      );
      console.log(userCredential);
      const idToken = await userCredential.user.getIdToken();
      console.log(idToken);

      const response = unwrapResult(
        await dispatch(authLogin({ token: idToken, role })),
      );
      console.log(response);
      if (response.statusCode === 200) {
        setFormValidation({
          ...formValidation,
          errors: {},
          message: '',
          loading: false,
        });

        notify(response.message);

        navigate('/profile');
        // console.log('response -- ', response);
        // Clear the Forms & Redirect to the profile page..
        // history.push('/profile');
        setUser({
          email: '',
          password: '',
        });

        if (response?.data?.idToken) {
          const singInToken = await signInWithCustomToken(
            auth,
            response?.data?.idToken,
          );
          if (singInToken?.user) {
            // Store Token for Local storage..
            localStorage.setItem('accessToken', singInToken?.user?.accessToken);
            navigate('/profile');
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
        message: errorMsg ?? 'Login failed',
        loading: false,
      });
      notify('login Failed');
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
          console.log(singInToken);
          if (singInToken?.user) {
            // Store Token for Local storage..
            localStorage.setItem('accessToken', singInToken?.user?.accessToken);
            notify(response.message);
            navigate('/profile');
          }
        }
      }

      // setName(result.user.displayName);
      // setEmail(result.user.email);
    } catch (error) {
      notify('Google sign-in failed');
      console.error(error);
    }
  };

  return (
    <div className="login-container">
      <div className="container-fluid">
        <div className="row no-gutters">
          <div className="col-lg-6 d-none d-lg-flex login-image-container">
            <div
              className="login-image"
              style={{ backgroundImage: `url(${loginBackground})` }}
            ></div>
          </div>
          <div className="col-lg-6 d-flex align-items-center justify-content-center">
            <div className="login-form">
              <ToastContainer />
              <h1>Welcome Back</h1>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="username">Email</label>
                  <input
                    type="text"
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
                  {formValidation.errors.email && (
                    <small className="text-danger">
                      {formValidation.errors.email}
                    </small>
                  )}
                </div>
                <div className="form-group">
                  <Link to="/forgotPassword" className="forgot-password">
                    Forgot Password?
                  </Link>
                </div>
                <button
                  disabled={formValidation.loading}
                  type="submit"
                  className="btn custom-btn-block"
                >
                  {!formValidation.loading ? 'Login' : 'Loading...'}
                </button>
              </form>
              <div className="signup-option mt-3">
                <span>
                  Don't have an account?<Link to="/Signup">Signup</Link>
                </span>
              </div>
              <div className="alternative-login mt-3">
                <button
                  className="btn btn-light mr-2"
                  onClick={handleGoogleSignIn}
                >
                  <FontAwesomeIcon icon={faGoogle} />
                </button>
                <button className="btn btn-light">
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

export default Login;
