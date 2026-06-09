// SidebarAdmin.jsx
import React from 'react';
import { Link } from 'react-router-dom';
// Import icons if you have them (example using react-icons)
// import { FiSettings, FiBarChart2, FiBookOpen, FiUsers, FiAward, FiFileText, FiTrendingUp, FiMessageSquare, FiLogOut } from 'react-icons/fi';

const SidebarAdmin = () => {

    // Styles for the sidebar container
    const sidebarStyle = {
        width: '250px', // Fixed width similar to the student sidebar
        backgroundColor: '#ffffff', // White background
        boxShadow: '2px 0 5px rgba(0, 0, 0, 0.1)', // Subtle shadow
        paddingTop: '20px', // Space at the top
        display: 'flex',
        flexDirection: 'column', // Stack items vertically
        height: '100vh', // Full viewport height
        overflowY: 'auto', // Add scrolling if content overflows
        boxSizing: 'border-box', // Include padding and border in the element's total width
    };

    // Styles for the Admin Portal heading section
    const portalHeadingSectionStyle = {
         display: 'flex',
         alignItems: 'center',
         padding: '0 20px 20px 20px', // Padding around the heading
         marginBottom: '15px', // Space below the heading section
         borderBottom: '1px solid #e0e0e0', // Separator line
         boxSizing: 'border-box', // Include padding and border in the element's total width
    };

    // Style for the settings icon next to the heading
    const settingsIconStyle = {
         fontSize: '1.8em',
         color: '#1a237e', // Dark blue color
         marginRight: '10px', // Space between icon and text
         flexShrink: 0, // Prevent icon from shrinking
    };

    // Styles for the Admin Portal heading text
    const portalHeadingStyle = {
        fontSize: '1.5em',
        color: '#1a237e', // Dark blue color
        fontWeight: 'bold',
        margin: 0, // Remove default margin
         // Consider adding overflow properties if text is very long
         overflow: 'hidden',
         textOverflow: 'ellipsis',
         whiteSpace: 'nowrap',
         flexGrow: 1, // Allow text to take available space
    };


    // Styles for the navigation links container
    const navContainerStyle = {
        flexGrow: 1, // Allows the navigation section to take up available space
        listStyle: 'none', // Remove default list bullets
        paddingLeft: 0, // Remove default padding
        margin: '0 0px', // Remove default margin, no horizontal padding here
    };

    // Styles for individual navigation items (li)
     const navItemStyle = {
        marginBottom: '5px', // Space between list items
     };


    // Styles for navigation links (Link component)
    const navLinkStyle = {
        display: 'flex', // Use flex to align icon and text
        alignItems: 'center',
        padding: '12px 20px', // Padding for clickable area
        textDecoration: 'none', // Remove underline
        color: '#555555', // Default link color
        fontSize: '1em',
        transition: 'background-color 0.2s ease, color 0.2s ease, border-left 0.2s ease',
        borderLeft: '4px solid transparent', // Default border state
         boxSizing: 'border-box', // Include padding and border
     };

    // Style for the active navigation link (Analytics color from screenshot)
    const activeNavLinkStyle = {
        ...navLinkStyle, // Inherit base styles
        backgroundColor: '#e3f2fd', // Light blue background for active state
        color: '#1a237e', // Dark blue text for active state
        fontWeight: 'bold',
        borderLeft: '4px solid #1a237e', // Blue border on the left for active state
         boxSizing: 'border-box', // Ensure box sizing is consistent
    };

     // Styles for icons within navigation links
     const navIconStyle = {
        fontSize: '1.2em',
        marginRight: '15px', // Space between icon and text
         flexShrink: 0, // Prevent icon from shrinking
     };


    // Styles for the Logout button container
    const logoutContainerStyle = {
        marginTop: 'auto', // Pushes the logout section to the bottom
        padding: '20px 20px',
        borderTop: '1px solid #e0e0e0', // Separator line above logout
         boxSizing: 'border-box', // Include padding and border
    };

    // Styles for the Logout button/link (red color from screenshot)
    const logoutButtonStyle = {
        display: 'flex',
        alignItems: 'center',
        padding: '12px 20px', // Padding
        textDecoration: 'none',
        color: '#d32f2f', // Red color for logout
        fontSize: '1em',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'color 0.2s ease',
        backgroundColor: 'transparent', // No background
        border: '1px solid #ef9a9a', // Light red border (matches screenshot)
        borderRadius: '4px', // Rounded corners (matches screenshot)
        width: '100%', // Full width
        textAlign: 'center', // Center content within the button
         justifyContent: 'center', // Center content within the button
         boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)', // Subtle shadow
         boxSizing: 'border-box', // Include padding and border
     };

     // Logout button hover style
      const logoutButtonHoverStyle = {
         color: '#b71c1c', // Darker red on hover
         borderColor: '#e57373', // Slightly darker border on hover
         boxShadow: '0 2px 4px rgba(0, 0, 0, 0.15)',
      };


    // State to manage the active link (for demonstration with Link components)
    // In a real app, you'd use useLocation from react-router-dom to determine the active link
    const [activeLink, setActiveLink] = React.useState('/admin/dashboard/analytics'); // Set default active link based on screenshot


  return (
    <div style={sidebarStyle}> {/* Apply sidebar style */}

        {/* Admin Portal Heading */}
         <div style={portalHeadingSectionStyle}>
             {/* Replace with actual settings icon component */}
              <span style={settingsIconStyle}>⚙️</span>
             <h3 style={portalHeadingStyle}>Admin Portal</h3> {/* Apply heading style */}
         </div>


        {/* Navigation Links */}
        <ul style={navContainerStyle}> {/* Apply nav container style */}
             <li style={navItemStyle}> {/* Apply nav item style */}
                 <Link
                    to="/admin/dashboard/analytics"
                     style={activeLink === '/admin/dashboard/analytics' ? activeNavLinkStyle : navLinkStyle}
                     onClick={() => setActiveLink('/admin/dashboard/analytics')} // Update active link on click
                 >
                    {/* Replace with actual icon component */}
                     <span style={navIconStyle}>📊</span> Analytics {/* Placeholder icon */}
                 </Link>
             </li>
              <li style={navItemStyle}>
                 <Link
                    to="/admin/dashboard/tickets"
                     style={activeLink === '/admin/dashboard/tickets' ? activeNavLinkStyle : navLinkStyle}
                     onClick={() => setActiveLink('/admin/dashboard/tickets')}
                 >
                    {/* Replace with actual icon component */}
                     <span style={navIconStyle}>📄</span> Ticket Management {/* Placeholder icon */}
                 </Link>
             </li>
              <li style={navItemStyle}>
                 <Link
                    to="/admin/dashboard/students"
                     style={activeLink === '/admin/dashboard/students' ? activeNavLinkStyle : navLinkStyle}
                     onClick={() => setActiveLink('/admin/dashboard/students')}
                 >
                    {/* Replace with actual icon component */}
                     <span style={navIconStyle}>👥</span> Student Profiles {/* Placeholder icon */}
                 </Link>
             </li>
              <li style={navItemStyle}>
                 <Link
                    to="/admin/dashboard/hackathons"
                     style={activeLink === '/admin/dashboard/hackathons' ? activeNavLinkStyle : navLinkStyle}
                     onClick={() => setActiveLink('/admin/dashboard/hackathons')}
                 >
                    {/* Replace with actual icon component */}
                     <span style={navIconStyle}>🏆</span> Hackathon Reviews {/* Placeholder icon */}
                 </Link>
             </li>
              <li style={navItemStyle}>
                 <Link
                    to="/admin/dashboard/docrequests"
                     style={activeLink === '/admin/dashboard/docrequests' ? activeNavLinkStyle : navLinkStyle}
                     onClick={() => setActiveLink('/admin/dashboard/docrequests')}
                 >
                    {/* Replace with actual icon component */}
                     <span style={navIconStyle}>📄</span> Document Requests {/* Placeholder icon */}
                 </Link>
             </li>
              <li style={navItemStyle}>
                 <Link
                    to="/admin/dashboard/interns"
                     style={activeLink === '/admin/dashboard/interns' ? activeNavLinkStyle : navLinkStyle}
                     onClick={() => setActiveLink('/admin/dashboard/interns')}
                 >
                    {/* Replace with actual icon component */}
                     <span style={navIconStyle}>📈</span> Internship Details {/* Placeholder icon */}
                 </Link>
             </li>
              <li style={navItemStyle}>
                 <Link
                    to="/admin/dashboard/chat"
                     style={activeLink === '/admin/dashboard/chat' ? activeNavLinkStyle : navLinkStyle}
                     onClick={() => setActiveLink('/admin/dashboard/chat')}
                 >
                    {/* Replace with actual icon component */}
                     <span style={navIconStyle}>💬</span> Live Chat {/* Placeholder icon */}
                 </Link>
             </li>
             {/* Add other admin links as needed */}
        </ul>

        {/* Logout Link/Button */}
        <div style={logoutContainerStyle}> {/* Apply logout container style */}
             <Link
                to="/" // Or your actual logout route
                 style={logoutButtonStyle} // Apply logout button style
                  onMouseOver={(e) => Object.assign(e.currentTarget.style, logoutButtonHoverStyle)}
                  onMouseOut={(e) => Object.assign(e.currentTarget.style, logoutButtonStyle)}
             >
                 {/* Replace with actual logout icon component */}
                 <span style={navIconStyle}>➡️</span> Logout {/* Placeholder icon */}
             </Link>
        </div>
    </div>
  );
};

export default SidebarAdmin;