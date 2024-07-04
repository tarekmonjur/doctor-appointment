import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
import { FaEdit } from 'react-icons/fa'; // Import Font Awesome edit icon
import './Profile.css';
import {
  fetchUserProfile,
  updateUserProfile,
} from '../../store/slices/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { unwrapResult } from '@reduxjs/toolkit';
import { ToastContainer, toast } from 'react-toastify';
import { ScaleLoader } from 'react-spinners'; // Import Spinner

const Profile = () => {
  const dispatch = useDispatch();
  const [profileData, setProfileData] = useState(null); // State to store profile data
  const [isEditing, setIsEditing] = useState(false);
  let [loading, setLoading] = useState(true);
  const [inputValue, setInputValue] = useState('');
  const [formFields, setFormFields] = useState({
    name: '',
    expertiseList: [],
    experience: '',
    bio: '',
    photoUrl: '',
  });
  const [photoPreviewUrl, setPreviewUrl] = useState('');
  // const { user } = useSelector((state) => state.auth.user);
  // console.log(user);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const resultAction = await dispatch(fetchUserProfile());
        const profile = unwrapResult(resultAction);
        setLoading(false);
        console.log(profile);
        setProfileData(profile.data);
        setFormFields({
          name: profile.data.name,
          expertiseList: profile.data.expertiseList,
          experience: profile.data.experience,
          bio: profile.data.bio,
          photoUrl: '',
        }); // Update formFields with the correct data
        setPreviewUrl(profile.data.photoUrl);
      } catch (error) {
        toast(error.message);
      }
    };

    fetchProfile();
  }, [dispatch, isEditing]);

  const handleEditClick = () => {
    setIsEditing(true);
    setFormFields({
      name: profileData.name,
      expertiseList: profileData.expertiseList,
      experience: profileData.experience,
      bio: profileData.bio,
      photoUrl: '',
    }); // Populate form fields with existing data
    setPreviewUrl(profileData.photoUrl);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'expertiseList') {
      setFormFields({
        ...formFields,
        expertiseList: [...formFields.expertiseList, value],
      });
    } else {
      setFormFields({
        ...formFields,
        [name]: value,
      });
    }
  };

  // TO HANDLE FILES ON CHANGE..
  const handleFileChange = (e) => {
    setFormFields((prevData) => ({
      ...prevData,
      photoUrl: e.target.files[0],
    }));
  };

  const handleFormSubmit = async (e) => {
    console.log('after submit', e);
    e.preventDefault();
    const formData = new FormData();

    formData.append('name', String(formFields.name));
    formData.append('bio', String(formFields.bio));
    formData.append('experience', Number(formFields.experience));

    formFields.expertiseList.forEach((item) =>
      formData.append('expertiseList', item),
    );

    if (formFields.photoUrl) {
      console.log('FORM FiELD - PHTO -- ', formFields.photoUrl);
      formData.append('file', formFields.photoUrl);
    }

    console.log('formFields data all - ', formFields);

    try {
      const resultAction = await dispatch(updateUserProfile(formData));
      console.log(resultAction.payload);
      const unwrapResultResponse = await unwrapResult(resultAction);
      setProfileData(resultAction);
      console.log('UNWRAP RESULT RESPONSE - ', unwrapResultResponse);

      setIsEditing(false);
      // Optionally, you can fetch the profile again to update local state with the latest data
      // await fetchProfile();
      // return resultAction;

      console.log(unwrapResult);
    } catch (error) {
      console.error('Updating profile failed:', profileData);
      if (error.error && error.error.statusCode === 400) {
        toast.error(error.error.message);
      } else {
        toast.error('An error occurred while updating your profile.');
      }
    }
  };

  const addTag = (event) => {
    if (event.key === 'Enter' && inputValue.trim() !== '') {
      event.preventDefault();
      // setTags([...tags, inputValue.trim()]);
      setFormFields({
        ...formFields,
        expertiseList: formFields.expertiseList?.length
          ? [...formFields.expertiseList, inputValue.trim()]
          : [inputValue.trim()],
      });
      setInputValue('');
    }
  };

  const removeTag = (indexToRemove) => {
    // setTags(tags.filter((_, index) => index !== indexToRemove));
    setFormFields({
      ...formFields,
      expertiseList: formFields.expertiseList.filter(
        (_, index) => index !== indexToRemove,
      ),
    });
  };

  if (loading) {
    return (
      <div className="flex text-center justify-center">
        <ScaleLoader size={150} color={'#18A0FB'} loading={loading} />
      </div>
    );
  }

  return (
    <div className="container">
      <ToastContainer />
      <div className="row justify-content-center mt-4 center">
        <div className="col-md-7">
          <div className="card shadow-sm">
            <img
              src={photoPreviewUrl || 'https://via.placeholder.com/150'}
              alt="Doctor's profile"
              className="rounded-circle mx-auto d-block mt-3"
              style={{ width: '150px', height: '150px', objectFit: 'cover' }}
            />
            <div className="card-body text-center">
              {isEditing ? (
                <form onSubmit={handleFormSubmit} type="multipart/form-data">
                  <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      value={formFields.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="expertise_list">Expertise List</label>
                    {/* <input
                      type="text"
                      className="form-control"
                      id="expertise_list"
                      name="expertise_list"
                      value={
                        formFields.expertise_list.length
                          ? formFields.expertise_list[
                              formFields.expertise_list.length - 1
                            ]
                          : ''
                      }
                      onChange={handleChange}
                    />
                    <ul>
                      {formFields.expertise_list.map((expertise, index) => (
                        <li key={index}>{expertise}</li>
                      ))}
                    </ul> */}
                    <div className="tags-input-wrapper">
                      <div className="tags">
                        {formFields?.expertiseList &&
                          formFields?.expertiseList?.length &&
                          formFields?.expertiseList?.map((tag, index) => (
                            <div key={index} className="tag">
                              {tag}
                              <span
                                className="remove-tag"
                                onClick={() => removeTag(index)}
                              >
                                x
                              </span>
                            </div>
                          ))}
                      </div>
                      <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={addTag}
                        placeholder="Press enter to add tags"
                        className="tagsInput"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="experience">Experience</label>
                    <input
                      type="text"
                      className="form-control"
                      id="experience"
                      name="experience"
                      value={formFields.experience}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="bio">Bio</label>
                    <textarea
                      className="form-control"
                      id="bio"
                      name="bio"
                      value={formFields.bio}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                  <div className="form-group">
                    <label htmlFor="imageUrl">Image File</label>
                    <input
                      type="file"
                      className="form-control"
                      id="file"
                      name="file"
                      onChange={handleFileChange}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Save
                  </button>
                </form>
              ) : (
                <div className="card-body text-center">
                  <h3 className="card-title">{profileData.name}</h3>
                  <p className="card-subtitle mb-2 text-muted">
                    {profileData?.expertiseList &&
                    profileData.expertiseList?.length ? (
                      profileData.expertiseList?.map((speciality, index) => (
                        <p key={index}>{speciality}</p>
                      ))
                    ) : (
                      <p>No Experties</p>
                    )}
                  </p>
                  <p className="card-text">
                    <span className="text-muted">Experience:</span>{' '}
                    {profileData.experience}+ years
                  </p>
                  <p className="card-text">{profileData.bio}</p>
                  <button
                    onClick={handleEditClick}
                    className="btn btn-link text-secondary"
                  >
                    <FaEdit /> Edit
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

// import React, { useState, useEffect } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
// import { FaEdit } from 'react-icons/fa'; // Import Font Awesome edit icon
// import './Profile.css';
// import {
//   fetchUserProfile,
//   updateUserProfile,
// } from '../../store/slices/authSlice';
// import { useDispatch, useSelector } from 'react-redux';
// import { unwrapResult } from '@reduxjs/toolkit';

// const Profile = () => {
//   const dispatch = useDispatch();
//   const [profileData, setProfileData] = useState(null); // State to store profile data
//   const [isEditing, setIsEditing] = useState(false);
//   const [formFields, setFormFields] = useState({
//     name: '',
//     expertise_list: [],
//     experience: Number(1),
//     bio: '',
//     photoUrl: '',
//   });

//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const resultAction = await dispatch(fetchUserProfile());
//         const profile = unwrapResult(resultAction);
//         console.log(profile);
//         setProfileData(resultAction.payload.data);
//         setFormFields(resultAction); // Populate form data with fetched profile
//       } catch (error) {
//         console.error(setProfileData.message);
//       }
//     };

//     fetchProfile();
//   }, [dispatch]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormFields({
//       ...formFields,
//       [name]: value,
//     });
//   };

//   const handleEditClick = () => {
//     setIsEditing(true);
//   };

//   const handleFormSubmit = async (e) => {
//     e.preventDefault();
//     const formData = new FormData();

//     console.log('FORM FIELDS - ', formFields);

//     formData.append('name', String(formFields.name));
//     formData.append('bio', String(formFields.bio));
//     formData.append('experience', Number(formFields.experience));
//     // formData.append('expertiseList', formFields?.expertise_list?.length ? [ ...formFields.expertise_list] : [] || []);
//     // formData.append('expertiseList', ['']);

//     if (formFields.photoUrl) {
//       formData.append('file', formFields.photoUrl);
//     }

//     // Check if values are present in formData
//     for (let [key, value] of formData.entries()) {
//       console.log(` FormData here - ${key}: ${value} - ${typeof value}`);
//     }

//     try {
//       const resultAction = await dispatch(updateUserProfile(formData));
//       const unwrapResultResponse = unwrapResult(resultAction);

//       console.log('UNWRAP RESULT RESPONSE - ', unwrapResultResponse);

//       setIsEditing(false);
//       // Optionally, you can fetch the profile again to update local state with the latest data
//       // await fetchProfile();

//       console.log(unwrapResult);
//     } catch (error) {
//       console.error('Updating profile failed:');
//     }
//   };

//   // const doctorName = 'Dr. John Doe';
//   // const specialization = 'Cardiologist';
//   // const experience = '10';
//   // const description =
//   //   'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin eget turpis eu ligula ultricies dictum.';
//   // const imageUrl = 'https://via.placeholder.com/150'; // Placeholder image URL

//   if (!profileData) {
//     return <div>Loading...</div>;
//   }

//   return (
//     <div className="container">
//       <div className="row justify-content-center mt-4">
//         <div className="col-md-7">
//           <div className="card shadow-sm">
//             <img
//               src={formFields.imageUrl || 'https://via.placeholder.com/150'}
//               alt="Doctor's profile"
//               className="rounded-circle mx-auto d-block mt-3"
//               style={{ width: '150px', height: '150px', objectFit: 'cover' }}
//             />
//             <div className="card-body text-center">
//               {isEditing ? (
//                 <form onSubmit={handleFormSubmit} type="multipart/form-data">
//                   <div className="form-group">
//                     <label htmlFor="name">Name</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       id="name"
//                       name="name"
//                       value={formFields.name}
//                       onChange={handleChange}
//                     />
//                   </div>
//                   <div className="form-group">
//                     <label htmlFor="expertise_list">Expertise List</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       id="expertise_list"
//                       name="expertise_list"
//                       value={formFields.expertise_list}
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
//                       value={formFields.experience}
//                       onChange={handleChange}
//                     />
//                   </div>
//                   <div className="form-group">
//                     <label htmlFor="bio">Bio</label>
//                     <textarea
//                       className="form-control"
//                       id="bio"
//                       name="bio"
//                       value={formFields.bio}
//                       onChange={handleChange}
//                     ></textarea>
//                   </div>
//                   <div className="form-group">
//                     <label htmlFor="imageUrl">Image URL</label>
//                     <input
//                       type="file"
//                       className="form-control"
//                       id="imageUrl"
//                       name="photoUrl"
//                       value={formFields.photoUrl}
//                       onChange={handleChange}
//                     />
//                   </div>
//                   <button type="submit" className="btn btn-primary">
//                     Save
//                   </button>
//                 </form>
//               ) : (
//                 <div className="card-body text-center">
//                   <h3 className="card-title">{profileData.name}</h3>
//                   <p className="card-subtitle mb-2 text-muted">
//                     {profileData.expertise_list <= 0
//                       ? 'No Experties'
//                       : profileData?.expertise_list?.map(
//                           (speciality, index) => (
//                             <p key={index}>{speciality}</p>
//                           ),
//                         )}
//                   </p>
//                   <p className="card-text">
//                     <span className="text-muted">Experience:</span>{' '}
//                     {profileData.experience}+ years
//                   </p>
//                   <p className="card-text">{profileData.bio}</p>
//                   <button
//                     onClick={handleEditClick}
//                     className="btn btn-link text-secondary"
//                   >
//                     <FaEdit /> Edit
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile;

// import React, { useState, useEffect } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
// import { FaEdit } from 'react-icons/fa'; // Import Font Awesome edit icon
// import { fetchUserProfile } from '../../store/slices/authSlice';
// import { useDispatch, useSelector } from 'react-redux';
// import { unwrapResult } from '@reduxjs/toolkit';
// // import { auth } from 'firebase-admin';

// const Profile = () => {
//   const dispatch = useDispatch();
//   const [profileData, setProfileData] = useState(null); // State to store profile data
//   const [isEditing, setIsEditing] = useState(false);

//   useEffect(() => {
//     const loginAndFetchProfile = async () => {
//       try {
//         const resultAction = await dispatch(fetchUserProfile());
//         // const result = unwrapResult(resultAction); // Ensure fetchUserProfile is successful, will throw if rejected
//         // setProfileData(result.payload);
//         setProfileData(resultAction.payload.data);
//         console.log(resultAction.payload.data);
//       } catch (error) {
//         console.error('Fetching profile failed:', error);
//         // Handle fetchUserProfile errors here
//       }
//     };

//     loginAndFetchProfile();
//   }, [dispatch, setProfileData]);

//   console.log(profileData);

//   // Dummy data
//   const doctorName = 'Dr. John Doe';
//   const specialization = 'Cardiologist';
//   const experience = '10';
//   const description =
//     'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin eget turpis eu ligula ultricies dictum.';
//   const imageUrl = 'https://via.placeholder.com/150'; // Placeholder image URL

//   if (!profileData) {
//     return <div>Loading...</div>;
//   }

//   return (
//     <div className="container">
//       <div className="row justify-content-center mt-4">
//         <div className="col-md-6">
//           <div className="card shadow-sm">
//             <img
//               src={imageUrl}
//               alt="Doctor's profile"
//               className="rounded-circle mx-auto d-block mt-3"
//               style={{ width: '150px', height: '150px', objectFit: 'cover' }}
//             />
//             <div className="card-body text-center">
//               <h3 className="card-title">{profileData.name}</h3>
//               {/* <p className="card-subtitle mb-2 text-muted">{specialization}</p> */}
//               <p className="card-subtitle mb-2 text-muted">
//                 {profileData.expertise_list <= 0
//                   ? specialization
//                   : profileData.expertise_list.map((speciality, index) => (
//                       <p key={index}>{speciality}</p>
//                     ))}
//               </p>
//               <p className="card-text">
//                 <span className="text-muted">Experience:</span>{' '}
//                 {profileData.experience}+ years
//               </p>
//               <p className="card-text">{profileData.bio || description}</p>
//               <button className="btn btn-link text-secondary">
//                 <FaEdit /> Edit
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile;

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
