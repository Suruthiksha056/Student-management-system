import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    year: '',
    rollNumber: '',
    password: '',
    confirmPassword: '',
  });

  const navigate = useNavigate();

  const departments = [
    'Computer Science and Engineering',
    'Artificial Intelligence and Data Science',
    'Artificial Science and Machine Learning',
    'Computer Science and Business Systems',
    'Electronics and Electrical Engineering',
    'Electronics and Communication Engineering',
    'Computer and Communication Engineering',
    'Mechanical Engineering',
    'Cybersecurity',
    'Information Technology',
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (Object.values(formData).some((val) => val === '')) {
      alert('Please fill all fields');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    try {
      // Register with rollNumber as username/email
      await axios.post('http://localhost:5000/api/auth/register', {
        name: formData.name,
  department: formData.department,
  year: formData.year,
  rollNumber: formData.rollNumber,
  password: formData.password
      });
      alert('Registration successful! Please login.');
      navigate('/student/login');
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        alert(err.response.data.message);
      } else {
        alert('Registration failed. Please try again.');
      }
    }
  };

  const pageContainerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f0f2f5',
    fontFamily: '"Open Sans", "Roboto", sans-serif',
    padding: '20px',
    boxSizing: 'border-box',
    overflowY: 'auto',
  };

  const cardStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    padding: '40px',
    width: '100%',
    maxWidth: '500px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    margin: '20px 0',
  };

  const headingStyle = {
    color: '#333333',
    fontSize: '1.8em',
    marginBottom: '30px',
  };

  const formStyle = {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    color: '#555555',
    fontSize: '1em',
    fontWeight: 'bold',
    textAlign: 'left',
  };

  const inputFieldStyle = {
    width: '100%',
    padding: '12px 15px',
    marginBottom: '20px',
    border: '1px solid #cccccc',
    borderRadius: '4px',
    fontSize: '1em',
    boxSizing: 'border-box',
    alignSelf: 'stretch',
  };

  const registerButtonStyle = {
    backgroundColor: '#1a73e8',
    color: 'white',
    padding: '12px 20px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1.1em',
    width: '100%',
    marginTop: '10px',
    transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    alignSelf: 'stretch',
  };

  const registerButtonHoverStyle = {
    backgroundColor: '#1558b0',
    boxShadow: '0 3px 6px rgba(0, 0, 0, 0.15)',
  };

  const registerButtonActiveStyle = {
    backgroundColor: '#0f4a8a',
    transform: 'scale(0.99)',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
  };

  const linksContainerStyle = {
    marginTop: '20px',
    fontSize: '0.9em',
    color: '#555555',
  };

  const loginLinkStyle = {
    color: '#1a73e8',
    cursor: 'pointer',
    textDecoration: 'none',
    fontWeight: 'bold',
  };

  const backHomeLinkStyle = {
    color: '#1a73e8',
    cursor: 'pointer',
    textDecoration: 'none',
    marginTop: '10px',
    display: 'block',
    fontSize: '0.9em',
  };

  return (
    <div style={pageContainerStyle}>
      <div style={cardStyle}>
        <h2 style={headingStyle}>Student Registration</h2>
        <form style={formStyle} onSubmit={handleRegister}>
          <label style={labelStyle} htmlFor="name">Full Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            style={inputFieldStyle}
          />

          <label style={labelStyle} htmlFor="rollNumber">Roll Number</label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            value={formData.rollNumber}
            onChange={handleChange}
            placeholder="Enter your roll number"
            style={inputFieldStyle}
          />

          <label style={labelStyle} htmlFor="department">Department</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            style={inputFieldStyle}
          >
            <option value="">Select Department</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>

          <label style={labelStyle} htmlFor="year">Year</label>
          <input
            id="year"
            name="year"
            type="number"
            min="1"
            max="4"
            value={formData.year}
            onChange={handleChange}
            placeholder="Enter your year"
            style={inputFieldStyle}
          />

          <label style={labelStyle} htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a password"
            style={inputFieldStyle}
          />

          <label style={labelStyle} htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            style={inputFieldStyle}
          />

          <button
            type="submit"
            style={registerButtonStyle}
            onMouseOver={(e) => Object.assign(e.currentTarget.style, registerButtonHoverStyle)}
            onMouseOut={(e) => Object.assign(e.currentTarget.style, registerButtonStyle)}
            onMouseDown={(e) => Object.assign(e.currentTarget.style, registerButtonActiveStyle)}
            onMouseUp={(e) => Object.assign(e.currentTarget.style, registerButtonHoverStyle)}
            onTouchStart={(e) => Object.assign(e.currentTarget.style, registerButtonActiveStyle)}
            onTouchEnd={(e) => Object.assign(e.currentTarget.style, registerButtonStyle)}
          >
            Register
          </button>
        </form>

        <p style={linksContainerStyle}>
          Already have an account?{' '}
          <span
            style={loginLinkStyle}
            onClick={() => navigate('/student/login')}
          >
            Login
          </span>
        </p>

        <span
          style={backHomeLinkStyle}
          onClick={() => navigate('/')}
        >
          Back to Home
        </span>
      </div>
    </div>
  );
};

export default Register;
