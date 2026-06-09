import { useState } from 'react'; // Needed for hover state
import { Link, useLocation, useNavigate } from 'react-router-dom'; // useLocation for active link

const Sidebar = () => {
  const location = useLocation(); // Hook to get the current route location
  const navigate = useNavigate(); // For logout navigation

  // State to manage hover for individual link items
   const [hoveredItem, setHoveredItem] = useState(null);

  // Define navigation links with paths and placeholder icons
  const navLinks = [
    { path: '/student/dashboard/staffs', label: 'Staff Directory', icon: '👨‍🏫' }, // Placeholder icons
    { path: '/student/dashboard/raise-ticket', label: 'Raise Ticket', icon: '📝' },
    { path: '/student/dashboard/view-tickets', label: 'My Tickets', icon: '🎫' },
    { path: '/student/dashboard/calendar', label: 'Sem Calendar', icon: '📅' },
    { path: '/student/dashboard/documents', label: 'Document Request', icon: '📄' },
    { path: '/student/dashboard/hackathon', label: 'Hackathon Submission', icon: '💻' },
    { path: '/student/dashboard/arrear', label: 'Arrear Status', icon: '📜' },
    { path: '/student/dashboard/internship', label: 'Internship Tracker', icon: '💼' },
    { path: '/student/dashboard/profile', label: 'My Profile', icon: '👤' },
    { path: '/student/dashboard/chat', label: 'Chat with Admin', icon: '💬' },
    { path: '/student/dashboard/helpdesk', label: 'Helpdesk', icon: '❓' },
  ];

  // Style for the main sidebar container
  const sidebarStyle = {
    width: '250px', // Adjusted width to match image
    backgroundColor: '#ffffff', // White background from the image
    height: '100vh', // Full viewport height
    padding: '20px 0', // Adjusted padding - potentially only vertical padding
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '2px 0 5px rgba(0, 0, 0, 0.1)', // Subtle shadow on the right side
    fontFamily: '"Open Sans", "Roboto", sans-serif', // Consistent font family
  };

  // Style for the header section (Student Portal, User Info)
  const headerStyle = {
    marginBottom: '30px', // Space below header
    padding: '0 20px 20px 20px', // Add horizontal padding back to header content
    borderBottom: '1px solid #eeeeee', // Separator line
  };

  // Style for the main title "Student Portal"
  const mainTitleStyle = {
    fontSize: '1.5em',
    color: '#0d47a1', // Deep blue color
    fontWeight: 600,
    marginBottom: '10px',
  };

  // Style for the user info (Demo Student, Number)
  const userInfoStyle = {
      fontSize: '0.9em',
      color: '#555555',
      marginBottom: '5px',
  };

  // Style for the user icon placeholder
  const userIconStyle = {
      fontSize: '1.2em',
      marginRight: '8px',
      color: '#1a73e8', // Blue color for the icon
  };


  // Style for the navigation list (ul)
  const navUlStyle = {
    listStyle: 'none', // Remove default bullets
    padding: '0 0', // Adjusted padding
    margin: 0, // Remove default margin
    flexGrow: 1, // Allow the list to take up available space
  };

  // Style for each navigation list item (li)
  const navLiStyle = {
    marginBottom: '5px', // Space between list items
    borderRadius: '4px', // Slightly rounded corners for list items
    overflow: 'hidden', // Prevents background from showing outside rounded corners
  };

  // Style for the navigation links (Link component)
  const navLinkStyle = {
    display: 'flex', // Use flex to align icon and text
    alignItems: 'center', // Vertically center icon and text
    padding: '10px 15px', // Padding inside the link item - kept consistent
    textDecoration: 'none', // Remove underline
    color: '#333333', // Default text color
    fontSize: '1em',
    transition: 'background-color 0.2s ease, color 0.2s ease',
    width: '100%', // Ensure link takes full width of its li parent
    boxSizing: 'border-box', // Include padding in the width
  };

  // Style for the active navigation link
  const activeNavLinkStyle = {
    backgroundColor: '#e3f2fd', // Light blue background for active link
    color: '#1a73e8', // Blue text color for active link
    fontWeight: 'bold',
  };

  // Style for the navigation link on hover
   const navLinkHoverStyle = {
       backgroundColor: '#f5f5f5', // Light grey background on hover
   };

  // Style for the icon within the navigation link
  const linkIconStyle = {
    fontSize: '1.2em',
    marginRight: '12px', // Slightly increased space between icon and text
     // Color of icon will change based on active state via parent Link style
     flexShrink: 0, // Prevent icon from shrinking
  };

    // Style for the text span within the navigation link to control wrapping
    const linkTextStyle = {
        flexGrow: 1, // Allow text to take up remaining space
        wordBreak: 'break-word', // Break long words if necessary
    };


  // Style for the Logout link item
  const logoutLiStyle = {
      marginTop: '20px', // Space above the logout link
      borderTop: '1px solid #eeeeee', // Separator line
      paddingTop: '15px', // Padding above the logout link
       borderRadius: '4px', // Consistent rounded corners
       overflow: 'hidden',
  };


  // Style for the Logout link
  const logoutLinkStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '10px 15px',
    textDecoration: 'none',
    color: '#e53935', // Red color for logout
    fontSize: '1em',
     transition: 'background-color 0.2s ease, color 0.2s ease',
      width: '100%', // Ensure link takes full width
      boxSizing: 'border-box', // Include padding in width
  };

   // Logout button hover style
   const logoutHoverStyle = {
        backgroundColor: '#ffebee', // Light red background on hover
        color: '#c62828', // Darker red text on hover
   };


    // Style for the Logout icon
  const logoutIconStyle = {
    fontSize: '1.2em',
    marginRight: '12px', // Consistent space
     color: '#e53935', // Red color for icon
     flexShrink: 0, // Prevent icon from shrinking
  };


  return (
    <div style={sidebarStyle}>
      <div style={headerStyle}>
        <h3 style={mainTitleStyle}>Student Portal</h3>
        {/* Placeholder for user info based on the image */}
        <div style={userInfoStyle}>
            <span style={userIconStyle}>&#128100;</span> {/* Person icon placeholder */}
            Demo Student
        </div>
        <div style={userInfoStyle}>123</div> {/* Placeholder student number */}
      </div>

      <ul style={navUlStyle}>
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;

          return (
            <li key={link.path} style={navLiStyle}
                 onMouseOver={() => setHoveredItem(link.path)}
                 onMouseOut={() => setHoveredItem(null)}
            >
              <Link
                to={link.path}
                style={{
                    ...navLinkStyle,
                    ...(isActive ? activeNavLinkStyle : {}), // Apply active style if active
                    ...(hoveredItem === link.path && !isActive ? navLinkHoverStyle : {}), // Apply hover if not active
                }}
              >
                <span style={linkIconStyle}>{link.icon}</span> {/* Icon placeholder */}
                 {/* Wrap text in a span to control wrapping behavior relative to icon */}
                <span style={linkTextStyle}>{link.label}</span>
              </Link>
            </li>
          );
        })}
         {/* Logout Link */}
        <li style={logoutLiStyle}
             onMouseOver={() => setHoveredItem('/logout')} // Use a unique key for logout hover
             onMouseOut={() => setHoveredItem(null)}
        >
            <Link
                to="/" // Navigate to home/login on logout
                style={{
                    ...logoutLinkStyle,
                     ...(hoveredItem === '/logout' ? logoutHoverStyle : {}), // Apply hover style
                }}
                onClick={() => {
                    // Handle logout logic here if needed
                    console.log('Logging out...');
                }}
            >
                 <span style={logoutIconStyle}>&#128682;</span> {/* Logout icon placeholder */}
                Logout
            </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;