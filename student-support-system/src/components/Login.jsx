import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [rollNumber, setRollNumber] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!rollNumber || !password) {
      alert('Please enter Roll Number and Password');
      return;
    }
    try {
      // Try login with rollNumber as email/username
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        rollNumber,
        password
      });
      // Save roll number for later use (e.g., for RaiseTicket)
      localStorage.setItem('rollNumber', rollNumber);
      // Save token if needed: localStorage.setItem('token', res.data.token);
      navigate('/student/dashboard/staffs');
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        alert(err.response.data.message);
      } else {
        alert('Login failed. Please try again.');
      }
    }
  };

  // Style for the overall page background and centering the card
  const pageContainerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f0f2f5', // Light grey background color from the image
    fontFamily: '"Open Sans", "Roboto", sans-serif', // Consistent font family
    padding: '20px',
    boxSizing: 'border-box',
  };

  // Style for the login card container
  const cardStyle = {
    backgroundColor: '#ffffff', // White background for the card
    borderRadius: '8px', // Rounded corners for the card
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)', // Subtle shadow for the card
    padding: '40px', // Padding inside the card
    width: '100%', // Make card responsive
    maxWidth: '400px', // Maximum width of the card
    display: 'flex',
    flexDirection: 'column', // Stack content inside card
    alignItems: 'center', // Center content horizontally in the card
    textAlign: 'center',
  };

  // Style for the heading inside the card
  const headingStyle = {
    color: '#333333', // Dark grey color for the heading
    fontSize: '1.8em', // Font size for the heading
    marginBottom: '30px', // Space below the heading
  };

  // Style for the form element
  const formStyle = {
    width: '100%', // Make form take full width of card padding
    display: 'flex',
    flexDirection: 'column', // Stack form elements
    // Changed alignItems to stretch to ensure children fill the width
    alignItems: 'stretch',
  };

  // Style for labels
  const labelStyle = {
    display: 'block', // Labels on their own line
    marginBottom: '8px', // Space below label
    color: '#555555', // Grey color for labels
    fontSize: '1em',
    fontWeight: 'bold',
  };

  // Style for input fields
  const inputStyle = {
    width: '100%', // Input fields take full width of form
    padding: '12px 15px', // Padding inside input fields
    marginBottom: '18px',
    border: '1px solid #cccccc', // Subtle border
    borderRadius: '4px', // Slightly rounded input edges
    fontSize: '1em',
    boxSizing: 'border-box', // Include padding and border in element's total width
    alignSelf: 'stretch', // Ensure input stretches in the flex column
  };

  // Style for the Login button
  const loginButtonStyle = {
    backgroundColor: '#1a73e8', // Blue color for the button
    color: 'white', // White text color
    padding: '12px 20px',
    border: 'none',
    borderRadius: '4px', // Slightly rounded button corners
    cursor: 'pointer',
    fontSize: '1.1em',
    width: '100%', // Button takes full width of form
    marginTop: '12px', // Space above button
    transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    boxSizing: 'border-box', // Ensure box sizing is consistent
    alignSelf: 'stretch', // Ensure button stretches in the flex column
  };

    // Button hover style
    const loginButtonHoverStyle = {
        backgroundColor: '#1558b0', // Darker blue on hover
        boxShadow: '0 3px 6px rgba(0, 0, 0, 0.15)',
    };

    // Button active style
    const loginButtonActiveStyle = {
        backgroundColor: '#0f4a8a', // Even darker blue on active
        transform: 'scale(0.99)',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
    };


  // Style for the links container
  const linksContainerStyle = {
    marginTop: '20px', // Space above the links
    fontSize: '0.9em',
    color: '#555555',
  };

  // Style for the Register link
  const registerLinkStyle = {
    color: '#1a73e8', // Blue color for the link
    cursor: 'pointer',
    textDecoration: 'none', // Remove underline
    fontWeight: 'bold',
  };

    // Style for the Back to Home link (added based on the image)
    const backHomeLinkStyle = {
        color: '#1a73e8', // Blue color
        cursor: 'pointer',
        textDecoration: 'none', // Remove underline
        marginTop: '10px', // Space above this link
        display: 'block', // Make it a block element for spacing
        fontSize: '0.9em',
    };


  return (
    <div style={pageContainerStyle}>
      <div style={cardStyle}>
        <h2 style={headingStyle}>Student Login</h2>
        <form style={formStyle} onSubmit={handleLogin}>
          <label style={labelStyle} htmlFor="rollNumber">Roll Number</label>
          <input
            id="rollNumber" // Add id to link label and input
            type="text"
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
            placeholder="Enter your roll number"
            style={inputStyle}
          />

          <label style={labelStyle} htmlFor="password">Password</label>
          <input
            id="password" // Add id to link label and input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            style={inputStyle}
          />

          <button
            type="submit"
            style={loginButtonStyle}
            onMouseOver={(e) => Object.assign(e.currentTarget.style, loginButtonHoverStyle)}
            onMouseOut={(e) => Object.assign(e.currentTarget.style, loginButtonStyle)}
            onMouseDown={(e) => Object.assign(e.currentTarget.style, loginButtonActiveStyle)}
            onMouseUp={(e) => Object.assign(e.currentTarget.style, loginButtonHoverStyle)}
            onTouchStart={(e) => Object.assign(e.currentTarget.style, loginButtonActiveStyle)}
            onTouchEnd={(e) => Object.assign(e.currentTarget.style, loginButtonStyle)}
          >
            Login
          </button>
        </form>

        <p style={linksContainerStyle}>
          Don't have an account?{' '}
          <span
            style={registerLinkStyle}
            onClick={() => navigate('/student/register')}
          >
            Register here
          </span>
        </p>

        {/* Back to Home link based on the image */}
        <span
            style={backHomeLinkStyle}
            onClick={() => navigate('/')} // Assuming '/' is the home route
        >
            Back to Home
        </span>

      </div>
    </div>
  );
};

export default Login;