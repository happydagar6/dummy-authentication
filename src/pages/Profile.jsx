import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';

const Profile = () => {
  const [userData, setUserData] = useState(null);
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // Get token and id from Redux
  const { token, id } = useSelector((state) => state.auth);

  useEffect(() => {
    // Redirect to login if no token is found
    if (!token) {
      navigate('/');
      return;
    }

    // Fetch user details using the ID
    fetch(`https://dummyjson.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setUserData(data))
      .catch((err) => console.error("Failed to fetch user data", err));
      
  }, [token, id, navigate]);

  const handleLogout = () => {
    dispatch(logout()); // Clears Redux and Local Storage
    navigate('/');
  };

  if (!userData) return <div className="page-container">Loading profile...</div>;

  return (
    <div className="page-container">
      <h1>Profile</h1>
      
      {/* Displaying User Information */}
      <div className="profile-details">
        <img src={userData.image} alt="Profile" className="profile-img" />
        <h2>Full Name : <span>{userData.firstName} {userData.lastName}</span></h2>
        <h2>Email : <span>{userData.email}</span></h2>
        <h2>Username : <span>{userData.username}</span></h2>
        <h2>Age : <span>{userData.age}</span></h2>
        <h2>Gender : <span>{userData.gender}</span></h2>
        <h2>Phone : <span>{userData.phone}</span></h2>
      </div>

      <button onClick={handleLogout} className="btn-white">Logout</button>
    </div>
  );
};

export default Profile;