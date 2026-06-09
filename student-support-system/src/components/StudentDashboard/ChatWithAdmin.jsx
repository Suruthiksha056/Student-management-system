// ChatWithAdmin.jsx
import React, { useState, useEffect, useRef } from 'react'; // Import useRef for scrolling
import StudentPageWrapper from './StudentPageWrapper';
// Import icons if you have them (example using react-icons)
// import { FiSend } from 'react-icons/fi';

const ChatWithAdmin = () => {
  const [messages, setMessages] = useState([
    { sender: 'admin', text: 'Hello, how can I assist you today?', timestamp: '12:00 PM' },
    { sender: 'student', text: 'You are now connected to student support chat.', timestamp: '12:02 PM' }, // Added example student message
     { sender: 'admin', text: 'How can I help you today regarding your student portal?', timestamp: '12:03 PM' },
  ]);
  const [newMessage, setNewMessage] = useState('');

   // Ref for the message area to auto-scroll
   const messagesEndRef = useRef(null);

    // Scroll to the bottom when messages update
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);


  const handleSend = () => {
    if (!newMessage.trim()) return;

     const now = new Date();
     // Simple timestamp format (e.g., 10:30 AM/PM)
     const timestamp = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages([...messages, { sender: 'student', text: newMessage, timestamp: timestamp }]);
    setNewMessage('');
  };

    // Handle sending message on Enter key press
    const handleInputKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };


    // Style for the main heading "Live Chat with Admin"
    const mainHeadingStyle = {
        fontSize: '1.8em',
        color: '#333333', // Dark grey color
        marginBottom: '5px', // Smaller space below the main heading
        fontWeight: 600,
        textAlign: 'left', // Align heading to the left
    };

     // Style for the subtitle "Chat with administration"
     const subtitleStyle = {
        fontSize: '1em',
        color: '#777777', // Medium grey color
        marginBottom: '20px', // Space below the subtitle
        textAlign: 'left',
     };


    // Style for the chat message area container
    const chatAreaContainerStyle = {
        backgroundColor: '#f5f5f5', // Very light grey background for chat area
        padding: '20px',
        height: '400px', // Increased height for a better chat view
        overflowY: 'auto', // Enable vertical scrolling
        marginBottom: '20px',
        borderRadius: '8px', // Rounded corners for the chat area
         display: 'flex',
         flexDirection: 'column', // Stack messages vertically
    };

    // Style for individual message containers (for alignment)
    const messageContainerStyle = (sender) => ({
        display: 'flex',
        justifyContent: sender === 'student' ? 'flex-end' : 'flex-start', // Align based on sender
        marginBottom: '15px', // Space between messages
        alignItems: 'flex-end', // Align items to the bottom (for timestamp)
    });

    // Style for admin avatar/identifier
     const adminIdentifierStyle = {
        width: '30px',
        height: '30px',
        borderRadius: '50%',
        backgroundColor: '#1a73e8', // Blue background
        color: 'white',
        fontSize: '0.9em',
        fontWeight: 'bold',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: '10px', // Space between avatar and message
        flexShrink: 0, // Prevent shrinking
     };


    // Style for the message bubble
    const messageBubbleStyle = (sender) => ({
        background: sender === 'student' ? '#e3f2fd' : '#ffffff', // Light blue for student, white for admin
        color: '#333333', // Dark grey text
        padding: '10px 15px',
        borderRadius: sender === 'student' ? '10px 10px 0 10px' : '10px 10px 10px 0', // Different border radius for sender
        maxWidth: '70%', // Limit bubble width
        wordBreak: 'break-word', // Break long words
         boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)', // Subtle shadow
    });

    // Style for the timestamp
     const timestampStyle = (sender) => ({
        fontSize: '0.8em',
        color: '#777777',
        marginTop: '5px', // Space above timestamp
         marginLeft: sender === 'student' ? '10px' : '0', // Space on the left for student timestamp
         marginRight: sender === 'admin' ? '10px' : '0', // Space on the right for admin timestamp
         flexShrink: 0, // Prevent shrinking
     });


    // Style for the input and button container
    const inputAreaStyle = {
        display: 'flex',
        gap: '10px', // Space between input and button
        alignItems: 'center', // Vertically align items
         padding: '10px', // Padding around the input area
         backgroundColor: '#ffffff', // White background
         borderRadius: '8px', // Rounded corners
         boxShadow: '0 1px 4px rgba(0, 0, 0, 0.1)', // Subtle shadow
    };

    // Style for the message input field
    const inputFieldStyle = {
        flex: 1, // Allow input to take up available space
        padding: '10px 15px',
        borderRadius: '20px', // More rounded corners for input
        border: '1px solid #cccccc',
        fontSize: '1em',
        boxSizing: 'border-box',
        backgroundColor: '#ffffff',
        outline: 'none', // Remove default outline
        transition: 'border-color 0.2s ease',
    };

     // Style for input field on focus
     const inputFieldFocusStyle = {
         borderColor: '#1a73e8', // Blue border on focus
     };


    // Style for the send button (circular blue button)
    const sendButtonStyle = {
        width: '40px', // Make button square
        height: '40px',
        borderRadius: '50%', // Make it circular
        backgroundColor: '#1a73e8', // Blue background color
        color: 'white', // White icon/text color
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        justifyContent: 'center', // Center icon horizontally
        alignItems: 'center', // Center icon vertically
        fontSize: '1.2em', // Size of the icon
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)', // Button shadow
        transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
        flexShrink: 0, // Prevent shrinking
    };

    // Send button hover style
     const sendButtonHoverStyle = {
        backgroundColor: '#1558b8', // Darker blue on hover
        boxShadow: '0 3px 6px rgba(0, 0, 0, 0.3)',
     };

     // Send button active style
      const sendButtonActiveStyle = {
        backgroundColor: '#0b3c8a', // Even darker blue on active
         transform: 'scale(0.95)',
         boxShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
      };


  return (
    <StudentPageWrapper>
      <h2 style={mainHeadingStyle}>Live Support</h2> {/* Updated heading text */}
       <p style={subtitleStyle}>Chat with administration</p> {/* Subtitle */}

      {/* Chat Message Area */}
      <div style={chatAreaContainerStyle}>
        {messages.map((msg, index) => (
          <div key={index} style={messageContainerStyle(msg.sender)}> {/* Apply message container style */}
             {/* Admin identifier/avatar */}
             {msg.sender === 'admin' && (
                 <div style={adminIdentifierStyle}>
                    {/* Replace with actual admin avatar/initials if available */}
                     {/* Using a placeholder here */}
                     A
                 </div>
             )}

            <div> {/* Wrapper for bubble and timestamp */}
                 <div style={messageBubbleStyle(msg.sender)}> {/* Apply message bubble style */}
                    {msg.text}
                 </div>
                 <div style={timestampStyle(msg.sender)}>{msg.timestamp}</div> {/* Timestamp */}
             </div>

             {/* Student identifier (optional, not in screenshot) */}
             {/* {msg.sender === 'student' && (
                 <div style={studentIdentifierStyle}>
                     You
                 </div>
             )} */}
          </div>
        ))}
         <div ref={messagesEndRef} /> {/* Empty div to scroll to */}
      </div>

      {/* Input and Send Button Area */}
      <div style={inputAreaStyle}> {/* Apply input area style */}
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={handleInputKeyPress} // Add key press handler
          placeholder="Type a message..." // Updated placeholder
          style={inputFieldStyle} // Apply input field style
           // Add focus effect (requires state or more complex CSS)
           onFocus={(e) => Object.assign(e.currentTarget.style, inputFieldFocusStyle)}
           onBlur={(e) => Object.assign(e.currentTarget.style, inputFieldStyle)} // Revert on blur
        />
        <button
            onClick={handleSend}
            style={sendButtonStyle} // Apply send button style
             // Add hover and active effects
             onMouseOver={(e) => Object.assign(e.currentTarget.style, sendButtonHoverStyle)}
             onMouseOut={(e) => Object.assign(e.currentTarget.style, sendButtonStyle)}
             onMouseDown={(e) => Object.assign(e.currentTarget.style, sendButtonActiveStyle)}
             onMouseUp={(e) => Object.assign(e.currentTarget.style, sendButtonHoverStyle)}
             onTouchStart={(e) => Object.assign(e.currentTarget.style, sendButtonActiveStyle)}
             onTouchEnd={(e) => Object.assign(e.currentTarget.style, sendButtonStyle)}
        >
             {/* Replace with an actual send icon component (e.g., from react-icons) */}
             ➤ {/* Using a unicode character as a placeholder icon */}
        </button>
      </div>
    </StudentPageWrapper>
  );
};

export default ChatWithAdmin;