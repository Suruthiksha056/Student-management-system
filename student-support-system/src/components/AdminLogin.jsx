import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleAdminLogin = (e) => {
    e.preventDefault();

    // Basic client-side authentication (for demonstration purposes)
    // In a real application, you would send these credentials to a backend API for verification.
    if (username === 'admin123' && password === 'admin123') {
      // Redirect to the admin dashboard on successful login
      navigate('/admin/dashboard/tickets');
    } else {
      // Show an error message for invalid credentials
      alert('Invalid Admin Credentials');
    }
  };

  // Adapted styles from RoleSelection
  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#ffffff', // White background like RoleSelection
      fontFamily: '"Open Sans", "Roboto", sans-serif', // Clean sans-serif font
      padding: '20px',
      boxSizing: 'border-box',
    },
    loginBox: { // Similar to cardStyle in RoleSelection
      backgroundColor: '#ffffff',
      padding: '40px', // Slightly more padding for a form
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      textAlign: 'center',
      width: '100%',
      maxWidth: '400px', // Keep a max width for the form box
      display: 'flex', // Use flex to arrange title and form
      flexDirection: 'column',
      alignItems: 'center',
    },
    title: { // Similar to headingStyle in RoleSelection
      color: '#1a237e', // Deep blue color
      fontSize: '2em', // Adjusted size for a form title
      fontWeight: 700,
      marginBottom: '30px', // Space below title
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      width: '100%', // Make form take full width of loginBox
    },
    label: { // Similar to label style (though not explicitly defined in RoleSelection, based on common form styles)
      textAlign: 'left',
      marginBottom: '8px',
      color: '#546e7a', // Muted grey-blue color
      fontSize: '0.9em', // Slightly smaller font
      fontWeight: 600, // Make labels bold
    },
    input: { // Similar to input style (based on common form styles)
      padding: '12px',
      marginBottom: '20px',
      border: '1px solid #cfd8dc', // Lighter border color
      borderRadius: '5px', // Slightly more rounded corners
      fontSize: '1em',
      boxSizing: 'border-box', // Include padding and border in the element's total width and height
      width: '100%', // Ensure input takes full width
    },
    button: { // Similar to primaryButtonStyle in RoleSelection
      backgroundColor: '#1976d2', // Blue background
      color: 'white', // White text
      padding: '12px 20px',
      border: 'none',
      borderRadius: '5px', // Rounded corners
      cursor: 'pointer',
      fontSize: '1.1em',
      width: '100%', // Make button fill the wrapper width
      transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      marginTop: '10px', // Space above the button
    },
    buttonHover: { // Similar to primaryButtonHoverStyle
      backgroundColor: '#1565c0', // Darker shade on hover
      boxShadow: '0 3px 6px rgba(0, 0, 0, 0.15)',
    },
    buttonActive: { // Similar to primaryButtonActiveStyle
       backgroundColor: '#0d47a1', // Even darker shade when active
       transform: 'scale(0.98)',
       boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
    },
    link: { // Similar to secondaryButtonStyle but as an anchor
      marginTop: '20px',
      color: '#1976d2', // Blue text color
      textDecoration: 'none', // Remove underline
      fontSize: '1em',
      transition: 'color 0.2s ease',
    },
    linkHover: { // Hover effect for the link
      color: '#1565c0', // Darker blue on hover
      textDecoration: 'underline', // Add underline on hover
    },
    credentialsText: { // Similar to the descriptive text in RoleSelection
      marginTop: '25px', // More space above
      fontSize: '0.9em', // Slightly smaller font
      color: '#546e7a', // Muted grey-blue color
      lineHeight: 1.5, // Improve readability
      textAlign: 'center',
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginBox}>
        <h2 style={styles.title}>Administrator Login</h2>
        <form onSubmit={handleAdminLogin} style={styles.form}>
          <label style={styles.label} htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            placeholder="Enter admin username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
          />

          <label style={styles.label} htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          <button
            type="submit"
            style={styles.button}
            onMouseOver={(e) => Object.assign(e.currentTarget.style, styles.buttonHover)}
            onMouseOut={(e) => Object.assign(e.currentTarget.style, styles.button)}
            onMouseDown={(e) => Object.assign(e.currentTarget.style, styles.buttonActive)}
            onMouseUp={(e) => Object.assign(e.currentTarget.style, styles.buttonHover)} // Return to hover style after click
            onTouchStart={(e) => Object.assign(e.currentTarget.style, styles.buttonActive)}
            onTouchEnd={(e) => Object.assign(e.currentTarget.style, styles.button)} // Return to normal style after touch
          >
            Login
          </button>
        </form>
        {/* Using anchor tag for navigation back to home */}
        <a
          href="/"
          style={styles.link}
          onMouseOver={(e) => Object.assign(e.currentTarget.style, styles.linkHover)}
          onMouseOut={(e) => Object.assign(e.currentTarget.style, styles.link)}
        >
          Back to Home
        </a>
        <div style={styles.credentialsText}>
          Default credentials:
          <div>Username: admin123</div>
          <div>Password: admin123</div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;