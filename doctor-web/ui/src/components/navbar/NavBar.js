// import React from 'react';
// import { Link } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { Navbar, Nav } from 'react-bootstrap';
// import './NavBar.css';
// import { useSelector } from 'react-redux';

// const NavBar = () => {
//   const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

//   return (
//     <Navbar expand="lg">
//       <Navbar.Brand href="/">YourApp</Navbar.Brand>
//       <Navbar.Toggle aria-controls="basic-navbar-nav" />
//       <Navbar.Collapse id="basic-navbar-nav">
//         <Nav className="mx-auto">
//           <Nav.Link as={Link} to="/availability">
//             Availability
//           </Nav.Link>
//           <Nav.Link as={Link} to="/bookings">
//             Bookings
//           </Nav.Link>
//           <Nav.Link as={Link} to="/profile">
//             Profile
//           </Nav.Link>
//           <Nav.Link href="/login" target="_blank" rel="noopener noreferrer">
//             Login
//           </Nav.Link>
//           <Nav.Link href="/signup" target="_blank" rel="noopener noreferrer">
//             Signup
//           </Nav.Link>
//           <Nav.Link as={Link} to="/logout">
//             Logout
//           </Nav.Link>
//         </Nav>
//       </Navbar.Collapse>
//     </Navbar>
//   );
// };

// export default NavBar;

import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Nav } from 'react-bootstrap';
import './NavBar.css';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { authLogout } from '../../store/slices/authSlice';
import { unwrapResult } from '@reduxjs/toolkit';
import { useNavigate } from 'react-router-dom';

// import { unwrapResult } from '@reduxjs/toolkit';
// import { authLogout } from '../../store/slices/authSlice';

const NavBar = () => {
  // const dispatch = useDispatch();
  const isAuthenticated = localStorage.getItem('accessToken');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    // const response = unwrapResult(
    //   await dispatch(authLogout()),
    // );

    const accessToken = localStorage.getItem('accessToken');

    if (accessToken) {
      // const response = await axios.get('http://localhost:3000/user/logout', {
      //   headers: {
      //     Accept: 'application/json',
      //     'Content-Type': 'application/json',
      //     Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
      //   },
      // });

      const responseLogout = unwrapResult(await dispatch(authLogout()));

      navigate('/login');
      console.log('response logout', responseLogout);
    }
  };

  return (
    <Navbar expand="lg">
      <Navbar.Brand as={Link} to="/">
        YourApp
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="mx-auto">
          <Nav.Link as={Link} to="/availability">
            Availability
          </Nav.Link>
          <Nav.Link as={Link} to="/bookings">
            Bookings
          </Nav.Link>
          <Nav.Link as={Link} to="/profile">
            Profile
          </Nav.Link>
          {!isAuthenticated && (
            <>
              <Nav.Link as={Link} to="/login">
                Login
              </Nav.Link>
              <Nav.Link as={Link} to="/signup">
                Signup
              </Nav.Link>
            </>
          )}
          {isAuthenticated && (
            <Nav.Link as={Link} onClick={handleLogout}>
              Logout
            </Nav.Link>
          )}
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
};

export default NavBar;
