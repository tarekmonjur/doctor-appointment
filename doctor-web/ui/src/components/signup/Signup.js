import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import './Signup.css';
import signupBackground from '../../assets/images/doc_image.jpg'; // Make sure you have the image
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGoogle, faApple } from '@fortawesome/free-brands-svg-icons';
import { useDispatch } from 'react-redux';
import { registerUser } from '../../features/auth/authActions';
import {
  auth,
  googleProvider,
  signInWithPopup,
  appleProvider,
} from '../../firebaseConfig';
import axios from 'axios';

const Signup = () => {
  const dispatch = useDispatch();
  const [user, setUser] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [role, setRole] = useState('doctor');
  const [googleToken, setGoogleToken] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(user);
    dispatch(registerUser({ ...user, role }));
  };

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const token = await result.user.getIdToken();

      setGoogleToken(token);
      // console.log('RESULT - ', result);
      // console.log('RESULT USER - ', result?.user);
      // console.log('TOKEN USER - ', token);

      // DEMO API CALLS FOR CHECKING BACKEND AUTH REGISTER FLOW..
      (async () => {
        const response = await axios.post(
          `http://localhost:3000/api/auth/register`,
          {
            token: token,
            role: 'doctor',
            provider: 'google',
          },
        );

        console.log('RESPONSE --  ', response);
      })();

      // setName(result.user.displayName);
      // setEmail(result.user.email);

      alert('Success: Google sign-in successful');
    } catch (error) {
      alert('Google sign-in failed');
      console.error(error);
    }
  };

  const AppleSignIn = () => {
    const signInWithApple = async () => {
      try {
        const result = await signInWithPopup(auth, appleProvider);
        console.log(result.user); // User is signed in
      } catch (error) {
        console.error(error); // Handle errors here
      }
    };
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
              <h1 className="text-center">Signup</h1>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    onChange={(e) => setUser({ ...user, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    onChange={(e) =>
                      setUser({ ...user, email: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    name="password"
                    onChange={(e) =>
                      setUser({ ...user, password: e.target.value })
                    }
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Signup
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
