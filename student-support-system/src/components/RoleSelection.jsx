// import { useNavigate } from 'react-router-dom';

// const RoleSelection = () => {
//   const navigate = useNavigate();

//   return (
//     <div style={{ textAlign: 'center', padding: '50px' }}>
//       <h2>Select Your Role</h2>
//       <button onClick={() => navigate('/student/login')}>Student</button>
//       <button onClick={() => navigate('/admin/login')}>Admin</button>
//     </div>
//   );
// };

// export default RoleSelection;

import { useNavigate } from 'react-router-dom';

const RoleSelection = () => {
  const navigate = useNavigate();

  // Main container styles for background and centering the whole content block
  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#ffffff', // White background
    fontFamily: '"Open Sans", "Roboto", sans-serif', // Clean sans-serif font
    padding: '20px',
    boxSizing: 'border-box',
  };

  // Style for the main heading
  const headingStyle = {
    color: '#1a237e', // Deep blue color
    fontSize: '2.5em', // Adjust size to match
    fontWeight: 700,
    marginBottom: '40px', // Space below heading
  };

  // Container for the role cards, arranged side-by-side using flexbox
  const cardsContainerStyle = {
    display: 'flex',
    flexDirection: 'row', // Arrange cards in a row
    gap: '30px', // Space between cards
    flexWrap: 'wrap', // Allow cards to wrap on smaller screens
    justifyContent: 'center', // Center cards if they wrap
  };

  // Base style for each role card
  const cardStyle = {
    backgroundColor: '#ffffff', // White card background
    borderRadius: '8px', // Subtle rounded corners
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)', // Soft shadow
    padding: '30px',
    display: 'flex',
    flexDirection: 'column', // Stack content inside card
    alignItems: 'center', // Center content horizontally inside card
    width: '300px', // Fixed width for cards (adjust as needed for responsiveness)
    textAlign: 'center',
  };

  // Style for the icon container within the card
  const iconContainerStyle = {
    width: '60px',
    height: '60px',
    borderRadius: '50%', // Circular background for the icon
    backgroundColor: '#e3f2fd', // Light blue background
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '20px', // Space below the icon
  };

  // Style for the placeholder icon (using a simple div/text or could be an SVG/Icon component)
  const iconStyle = {
    fontSize: '30px', // Size of the icon
    color: '#1976d2', // Blue color for the icon
    // Note: For exact icons, you would typically use an icon library (e.g., react-icons)
    // or embed SVGs here. This is a placeholder representation.
  };

  // Style for the role title inside the card
  const roleTitleStyle = {
    color: '#1a237e', // Deep blue color
    fontSize: '1.5em',
    fontWeight: 600,
    marginBottom: '10px', // Space below title
  };

  // Style for the role description inside the card
  const roleDescriptionStyle = {
    color: '#546e7a', // Muted grey-blue color
    fontSize: '1em',
    marginBottom: '20px', // Space below description
    minHeight: '40px', // Ensure consistent height for descriptions
  };

  // Style for the primary action button (Login)
  const primaryButtonWrapperStyle = {
      width: '100%', // Make button wrapper take full width of card
      marginBottom: '15px', // Space below login button
  };

  const primaryButtonStyle = {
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
  };

   const primaryButtonHoverStyle = {
        backgroundColor: '#1565c0', // Darker shade on hover
        boxShadow: '0 3px 6px rgba(0, 0, 0, 0.15)',
   };

    const primaryButtonActiveStyle = {
        backgroundColor: '#0d47a1', // Even darker shade when active
        transform: 'scale(0.98)',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
    };

  // Style for the secondary action button (Register)
    const secondaryButtonWrapperStyle = {
        width: '100%', // Make button wrapper take full width of card
    };

  const secondaryButtonStyle = {
    backgroundColor: '#ffffff', // White background
    color: '#1976d2', // Blue text color
    padding: '12px 20px',
    border: '1px solid #1976d2', // Blue border
    borderRadius: '5px', // Rounded corners
    cursor: 'pointer',
    fontSize: '1.1em',
     width: '100%', // Make button fill the wrapper width
    transition: 'background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
  };

    const secondaryButtonHoverStyle = {
        backgroundColor: '#e3f2fd', // Light blue background on hover
        color: '#1565c0', // Darker blue text on hover
        boxShadow: '0 3px 6px rgba(0, 0, 0, 0.1)',
    };

     const secondaryButtonActiveStyle = {
        backgroundColor: '#bbdefb', // Even lighter blue when active
         color: '#0d47a1', // Even darker blue text when active
        transform: 'scale(0.98)',
         boxShadow: '0 1px 3px rgba(0, 0, 0, 0.15)',
    };


  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>Select Your Role</h2>
      <div style={cardsContainerStyle}>
        {/* Student Role Card */}
        <div style={cardStyle}>
          <div style={iconContainerStyle}>
            {/* Placeholder for Student Icon */}
            <div style={iconStyle}>&#128100;</div> {/* Unicode for a person icon */}
          </div>
          <h3 style={roleTitleStyle}>Student</h3>
          <p style={roleDescriptionStyle}>
            Access student services, submit requests, track applications
          </p>
          <div style={primaryButtonWrapperStyle}>
                <button
                    style={primaryButtonStyle}
                    onClick={() => navigate('/student/login')}
                     onMouseOver={(e) => Object.assign(e.currentTarget.style, primaryButtonHoverStyle)}
                    onMouseOut={(e) => Object.assign(e.currentTarget.style, primaryButtonStyle)}
                     onMouseDown={(e) => Object.assign(e.currentTarget.style, primaryButtonActiveStyle)}
                     onMouseUp={(e) => Object.assign(e.currentTarget.style, primaryButtonHoverStyle)}
                     onTouchStart={(e) => Object.assign(e.currentTarget.style, primaryButtonActiveStyle)}
                     onTouchEnd={(e) => Object.assign(e.currentTarget.style, primaryButtonStyle)}
                >
                    Login
                </button>
            </div>
             <div style={secondaryButtonWrapperStyle}>
                <button
                    style={secondaryButtonStyle}
                    onClick={() => navigate('/student/register')}
                     onMouseOver={(e) => Object.assign(e.currentTarget.style, secondaryButtonHoverStyle)}
                    onMouseOut={(e) => Object.assign(e.currentTarget.style, secondaryButtonStyle)}
                    onMouseDown={(e) => Object.assign(e.currentTarget.style, secondaryButtonActiveStyle)}
                    onMouseUp={(e) => Object.assign(e.currentTarget.style, secondaryButtonHoverStyle)}
                    onTouchStart={(e) => Object.assign(e.currentTarget.style, secondaryButtonActiveStyle)}
                    onTouchEnd={(e) => Object.assign(e.currentTarget.style, secondaryButtonStyle)}
                >
                    Register
                </button>
            </div>
        </div>

        {/* Administrator Role Card */}
        <div style={cardStyle}>
           <div style={iconContainerStyle}>
             {/* Placeholder for Admin Icon */}
            <div style={iconStyle}>&#9881;</div> {/* Unicode for a gear icon */}
          </div>
          <h3 style={roleTitleStyle}>Administrator</h3>
          <p style={roleDescriptionStyle}>
            Manage student requests, update information, view analytics
          </p>
           <div style={primaryButtonWrapperStyle}>
                <button
                    style={primaryButtonStyle}
                    onClick={() => navigate('/admin/login')}
                     onMouseOver={(e) => Object.assign(e.currentTarget.style, primaryButtonHoverStyle)}
                    onMouseOut={(e) => Object.assign(e.currentTarget.style, primaryButtonStyle)}
                    onMouseDown={(e) => Object.assign(e.currentTarget.style, primaryButtonActiveStyle)}
                    onMouseUp={(e) => Object.assign(e.currentTarget.style, primaryButtonHoverStyle)}
                    onTouchStart={(e) => Object.assign(e.currentTarget.style, primaryButtonActiveStyle)}
                    onTouchEnd={(e) => Object.assign(e.currentTarget.style, primaryButtonStyle)}
                >
                    Login
                </button>
            </div>
            {/* No Register button for Admin based on the image */}
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
