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
  const [inputValue, setInputValue] = useState('');
  const [formFields, setFormFields] = useState({
    name: '',
    expertiseList: [],
    experience: '',
    bio: '',
    photoUrl: '',
  });
  const [photoPreviewUrl, setPreviewUrl] = useState('');
  const { user, error, loading } = useSelector((state) => state?.auth);
  console.log('CHECKING THE USER - ', user);

  useEffect(() => {
    unwrapResult(dispatch(fetchUserProfile()));
  }, [dispatch]);

  useEffect(() => {
    if (!loading && error) {
      toast(error.message);
    }

    if (user && !error && !loading) {
      setProfileData(user);
      setFormFields({
        name: user.name,
        expertiseList: user.expertiseList,
        experience: user.experience,
        bio: user.bio,
        photoUrl: '',
      });
      setPreviewUrl(user?.photoUrl);
    }
  }, [user, error, loading, isEditing]);

  const handleEditClick = () => {
    setIsEditing(true);
    setFormFields({
      name: profileData.name,
      expertiseList: profileData.expertiseList,
      experience: profileData.experience,
      bio: profileData.bio,
      photoUrl: '',
    });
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
    e.preventDefault();
    const formData = new FormData();

    formData.append('name', String(formFields.name));
    formData.append('bio', String(formFields.bio));
    formData.append('experience', Number(formFields.experience));

    formFields.expertiseList.forEach((item) =>
      formData.append('expertiseList', item),
    );

    if (formFields.photoUrl) {
      formData.append('file', formFields.photoUrl);
    }

    try {
      dispatch(updateUserProfile(formData));

      setIsEditing(false);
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
                      value={formFields?.name}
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
                      {/* <div className="tags">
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
                      </div> */}
                      <div className="tags">
                        {Array.isArray(formFields?.expertiseList) &&
                          formFields.expertiseList.length > 0 &&
                          formFields.expertiseList.map((tag, index) => (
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
                      value={formFields?.experience}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="bio">Bio</label>
                    <textarea
                      className="form-control"
                      id="bio"
                      name="bio"
                      value={formFields?.bio}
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
                  <div className="divided">
                    <button
                      onClick={(e) => setIsEditing(false)}
                      type="submit"
                      className="btn btn-primary cancle"
                    >
                      Cancle
                    </button>
                    <button type="submit" className="btn btn-primary save">
                      Save
                    </button>
                  </div>
                </form>
              ) : (
                <div className="card-body text-center">
                  <h3 className="card-title ">{profileData?.name}</h3>
                  <h4>Experties </h4>
                  <p className="card-subtitle mb-2 text-muted  head-experties">
                    {profileData?.expertiseList &&
                    profileData.expertiseList?.length ? (
                      profileData.expertiseList?.map((speciality, index) => (
                        <p className="experties" key={index}>
                          {speciality}
                        </p>
                      ))
                    ) : (
                      <p>No Experties</p>
                    )}
                  </p>
                  <p className="card-text">
                    <span className="text-muted">Experience:</span>{' '}
                    {profileData?.experience}+ years
                  </p>
                  <p className="card-text">{profileData?.bio}</p>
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
