// import React, { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { useDispatch } from 'react-redux';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { resetPassword } from '../../store/slices/authSlice';
// import { unwrapResult } from '@reduxjs/toolkit';

// const ForgotPassword = () => {
//   const dispatch = useDispatch();
//   const [formData, setFormData] = useState({
//     newPassword: '',
//     confirmPassword: '',
//   });
//   const [formValidation, setFormValidation] = useState({
//     errors: {},
//     loading: false,
//     valid: true,
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const handleValidation = () => {
//     const errors = {};
//     let valid = true;

//     if (!formData.newPassword.trim()) {
//       errors.newPassword = 'New password is required';
//       valid = false;
//     }
//     if (!formData.confirmPassword.trim()) {
//       errors.confirmPassword = 'Confirm password is required';
//       valid = false;
//     }
//     if (formData.newPassword !== formData.confirmPassword) {
//       errors.confirmPassword = 'Passwords do not match';
//       valid = false;
//     }

//     return { valid, errors };
//   };

//   const notify = (message) => toast(message);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const { valid, errors } = handleValidation();

//     if (!valid) {
//       setFormValidation({
//         ...formValidation,
//         errors,
//         loading: false,
//         valid,
//       });
//       return;
//     }

//     try {
//       setFormValidation({
//         ...formValidation,
//         errors: {},
//         message: '',
//         loading: true,
//       });

//       const response = await dispatch(
//         resetPassword({ newPassword: formData.newPassword }),
//       );
//       const result = unwrapResult(response);

//       setFormValidation({
//         ...formValidation,
//         loading: false,
//       });

//       notify('Password reset successfully');
//       setFormData({
//         newPassword: '',
//         confirmPassword: '',
//       });
//     } catch (err) {
//       console.error('Password reset failed:', err);
//       setFormValidation({
//         ...formValidation,
//         loading: false,
//         errors: { submit: 'Password reset failed' },
//       });
//     }
//   };

//   return (
//     <div className="container">
//       <ToastContainer />
//       <div className="row justify-content-center mt-4">
//         <div className="col-md-8.5">
//           <div className="card shadow-sm">
//             <div className="card-body">
//               <h3 className="card-title text-center">Reset Password</h3>
//               <form onSubmit={handleSubmit}>
//                 <div className="form-group">
//                   <label htmlFor="newPassword">New Password</label>
//                   <input
//                     type="password"
//                     className="form-control"
//                     id="newPassword"
//                     name="newPassword"
//                     value={formData.newPassword}
//                     onChange={handleChange}
//                   />
//                   {formValidation.errors.newPassword && (
//                     <small className="text-danger">
//                       {formValidation.errors.newPassword}
//                     </small>
//                   )}
//                 </div>
//                 <div className="form-group">
//                   <label htmlFor="confirmPassword">Confirm Password</label>
//                   <input
//                     type="password"
//                     className="form-control"
//                     id="confirmPassword"
//                     name="confirmPassword"
//                     value={formData.confirmPassword}
//                     onChange={handleChange}
//                   />
//                   {formValidation.errors.confirmPassword && (
//                     <small className="text-danger">
//                       {formValidation.errors.confirmPassword}
//                     </small>
//                   )}
//                 </div>
//                 {formValidation.errors.submit && (
//                   <div className="alert alert-danger" role="alert">
//                     {formValidation.errors.submit}
//                   </div>
//                 )}
//                 <button
//                   disabled={formValidation.loading}
//                   type="submit"
//                   className="btn btn-primary w-100"
//                 >
//                   {formValidation.loading ? 'Loading...' : 'Reset Password'}
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ForgotPassword;

import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useDispatch } from 'react-redux';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  sendPasswordResetEmailRequest,
  resetPassword,
} from '../../store/slices/authSlice';
import { unwrapResult } from '@reduxjs/toolkit';

const ForgotPassword = () => {
  const dispatch = useDispatch();
  const [step, setStep] = useState(1); // 1: Enter email, 2: Reset password
  const [formData, setFormData] = useState({
    email: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [formValidation, setFormValidation] = useState({
    errors: {},
    loading: false,
    valid: true,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleValidation = () => {
    const errors = {};
    let valid = true;

    if (step === 1 && !formData.email.trim()) {
      errors.email = 'Email is required';
      valid = false;
    }

    if (step === 2) {
      if (!formData.newPassword.trim()) {
        errors.newPassword = 'New password is required';
        valid = false;
      }
      if (!formData.confirmPassword.trim()) {
        errors.confirmPassword = 'Confirm password is required';
        valid = false;
      }
      if (formData.newPassword !== formData.confirmPassword) {
        errors.confirmPassword = 'Passwords do not match';
        valid = false;
      }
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

      if (step === 1) {
        // Dispatch action to send password reset email
        const response = await dispatch(
          sendPasswordResetEmailRequest({ email: formData.email }),
        );
        unwrapResult(response);
        notify('Password reset email sent successfully');
        setStep(2); // Move to the next step
      } else {
        // Dispatch action to reset password
        const response = await dispatch(
          resetPassword({ newPassword: formData.newPassword }),
        );
        unwrapResult(response);
        notify('Password reset successfully');
        setFormData({
          newPassword: '',
          confirmPassword: '',
        });
      }
    } catch (err) {
      console.error('Password reset failed:', err);
      setFormValidation({
        ...formValidation,
        loading: false,
        errors: { submit: 'Password reset failed' },
      });
    } finally {
      setFormValidation({
        ...formValidation,
        loading: false,
      });
    }
  };

  return (
    <div className="container">
      <ToastContainer />
      <div className="row justify-content-center mt-4">
        <div className="col-md-8.5">
          <div className="card shadow-sm">
            <div className="card-body">
              <h3 className="card-title text-center">
                {step === 1 ? 'Forgot Password' : 'Reset Password'}
              </h3>
              <form onSubmit={handleSubmit}>
                {step === 1 && (
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {formValidation.errors.email && (
                      <small className="text-danger">
                        {formValidation.errors.email}
                      </small>
                    )}
                  </div>
                )}
                {step === 2 && (
                  <>
                    <div className="form-group">
                      <label htmlFor="newPassword">New Password</label>
                      <input
                        type="password"
                        className="form-control"
                        id="newPassword"
                        name="newPassword"
                        value={formData.newPassword}
                        onChange={handleChange}
                      />
                      {formValidation.errors.newPassword && (
                        <small className="text-danger">
                          {formValidation.errors.newPassword}
                        </small>
                      )}
                    </div>
                    <div className="form-group">
                      <label htmlFor="confirmPassword">Confirm Password</label>
                      <input
                        type="password"
                        className="form-control"
                        id="confirmPassword"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                      />
                      {formValidation.errors.confirmPassword && (
                        <small className="text-danger">
                          {formValidation.errors.confirmPassword}
                        </small>
                      )}
                    </div>
                  </>
                )}
                {formValidation.errors.submit && (
                  <div className="alert alert-danger" role="alert">
                    {formValidation.errors.submit}
                  </div>
                )}
                <button
                  disabled={formValidation.loading}
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  {formValidation.loading
                    ? 'Loading...'
                    : step === 1
                      ? 'Send Reset Email'
                      : 'Reset Password'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
