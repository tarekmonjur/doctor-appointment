import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
import { FaEdit } from 'react-icons/fa'; // Import Font Awesome edit icon
import { fetchUserProfile } from '../../store/slices/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { unwrapResult } from '@reduxjs/toolkit';
// import { auth } from 'firebase-admin';

const Profile = () => {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.auth); // Replace 'auth' with your slice name
  console.log(user);

  useEffect(() => {
    const loginAndFetchProfile = async () => {
      try {
        const resultAction = await dispatch(fetchUserProfile());
        unwrapResult(resultAction); // Ensure fetchUserProfile is successful, will throw if rejected
        console.log(resultAction);

        return resultAction.data;
      } catch (error) {
        console.error('Fetching profile failed:', error);
        // Handle fetchUserProfile errors here
      }
    };

    loginAndFetchProfile();
  }, [dispatch]);

  // Dummy data
  const doctorName = 'Dr. John Doe';
  const specialization = 'Cardiologist';
  const experience = '10';
  const description =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin eget turpis eu ligula ultricies dictum.';
  const imageUrl = 'https://via.placeholder.com/150'; // Placeholder image URL

  return (
    <div className="container">
      <div className="row justify-content-center mt-4">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <img
              src={imageUrl}
              alt="Doctor's profile"
              className="rounded-circle mx-auto d-block mt-3"
              style={{ width: '150px', height: '150px', objectFit: 'cover' }}
            />
            <div className="card-body text-center">
              <h3 className="card-title">{doctorName}</h3>
              <p className="card-subtitle mb-2 text-muted">{specialization}</p>
              <p className="card-text">
                <span className="text-muted">Experience:</span> {experience}+
                years
              </p>
              <p className="card-text">{description}</p>
              <button className="btn btn-link text-secondary">
                <FaEdit /> Edit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

// import React, { useEffect, useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { FaEdit } from 'react-icons/fa';
// import { fetchUserProfile } from '../../store/slices/authSlice';
// import { useDispatch, useSelector } from 'react-redux';
// import { unwrapResult } from '@reduxjs/toolkit';

// const Profile = () => {
//   const dispatch = useDispatch();
//   const { user, loading, error, token } = useSelector((state) => state.auth);

//   const [isEditing, setIsEditing] = useState(false);
//   const [formData, setFormData] = useState({
//     name: '',
//     specialization: '',
//     experience: '',
//     description: '',
//     imageUrl: '',
//   });

//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const resultAction = await dispatch(fetchUserProfile());
//         const profile = unwrapResult(resultAction);
//         setFormData(profile);
//       } catch (error) {
//         console.error('Fetching profile failed:', error);
//       }
//     };

//     fetchProfile();
//   }, [dispatch]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const handleEditClick = () => {
//     setIsEditing(true);
//   };

//   const handleFormSubmit = async (e) => {
//     e.preventDefault();
//     // try {
//     //   const resultAction = await dispatch(updateUserProfile(formData));
//     //   unwrapResult(resultAction);
//     //   setIsEditing(false);
//     // } catch (error) {
//     //   console.error('Updating profile failed:', error);
//     // }
//   };

//   return (
//     <div className="container">
//       <div className="row justify-content-center mt-4">
//         <div className="col-md-6">
//           <div className="card shadow-sm">
//             <img
//               src={formData.imageUrl || 'https://via.placeholder.com/150'}
//               alt="Doctor's profile"
//               className="rounded-circle mx-auto d-block mt-3"
//               style={{ width: '150px', height: '150px', objectFit: 'cover' }}
//             />
//             <div className="card-body text-center">
//               {isEditing ? (
//                 <form onSubmit={handleFormSubmit}>
//                   <div className="form-group">
//                     <label htmlFor="name">Name</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       id="name"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                     />
//                   </div>
//                   <div className="form-group">
//                     <label htmlFor="specialization">Specialization</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       id="specialization"
//                       name="specialization"
//                       value={formData.specialization}
//                       onChange={handleChange}
//                     />
//                   </div>
//                   <div className="form-group">
//                     <label htmlFor="experience">Experience</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       id="experience"
//                       name="experience"
//                       value={formData.experience}
//                       onChange={handleChange}
//                     />
//                   </div>
//                   <div className="form-group">
//                     <label htmlFor="description">Description</label>
//                     <textarea
//                       className="form-control"
//                       id="description"
//                       name="description"
//                       value={formData.description}
//                       onChange={handleChange}
//                     ></textarea>
//                   </div>
//                   <div className="form-group">
//                     <label htmlFor="imageUrl">Image URL</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       id="imageUrl"
//                       name="imageUrl"
//                       value={formData.imageUrl}
//                       onChange={handleChange}
//                     />
//                   </div>
//                   <button type="submit" className="btn btn-primary">
//                     Save
//                   </button>
//                 </form>
//               ) : (
//                 <>
//                   <h3 className="card-title">{formData.name}</h3>
//                   <p className="card-subtitle mb-2 text-muted">
//                     {formData.specialization}
//                   </p>
//                   <p className="card-text">
//                     <span className="text-muted">Experience:</span>{' '}
//                     {formData.experience}+ years
//                   </p>
//                   <p className="card-text">{formData.description}</p>
//                   <button
//                     className="btn btn-link text-secondary"
//                     onClick={handleEditClick}
//                   >
//                     <FaEdit /> Edit
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile;
