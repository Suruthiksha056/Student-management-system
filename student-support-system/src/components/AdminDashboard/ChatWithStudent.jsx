// ChatWithStudent.jsx
import React, { useState, useEffect, useRef } from 'react';
import AdminPageWrapper from './AdminPageWrapper';

const ChatWithStudent = () => {
  const [chats, setChats] = useState([
    {
      id: 1, // Added ID for safer state updates
      student: 'Kiruthika S',
      roll: '23CB024',
      messages: [
        { sender: 'student', text: 'My lab system is not working.', timestamp: '10:00 AM' },
        { sender: 'admin', text: 'Technician will check it today.', timestamp: '10:05 AM' },
      ],
    },
    {
      id: 2,
      student: 'Sowmya Tiwari',
      roll: '21AIDS034',
      messages: [{ sender: 'student', text: 'Need help with hostel allocation.', timestamp: '11:30 AM' }],
    },
      {
      id: 3,
      student: 'Rahul M',
      roll: '22CSE011',
      messages: [
          { sender: 'student', text: 'Query about course registration.', timestamp: '09:15 AM' },
          { sender: 'admin', text: 'Please provide your registration number.', timestamp: '09:20 AM' },
          { sender: 'student', text: 'My number is 12345.', timestamp: '09:22 AM' },
      ],
      },
  ]);

  const [adminInputs, setAdminInputs] = useState({});

   // Refs for message areas to auto-scroll for each chat thread
   const messagesEndRefs = useRef({});

    // Scroll to the bottom of each chat thread when its messages update
    useEffect(() => {
         chats.forEach(chat => {
             messagesEndRefs.current[chat.id]?.scrollIntoView({ behavior: "smooth" });
         });
    }, [chats]); // Depend on chats state


  const handleReply = (chatId) => { // Use chatId instead of index
    const message = adminInputs[chatId]?.trim();
    if (!message) return;

     const now = new Date();
     // Simple timestamp format (e.g., 10:30 AM/PM)
     const timestamp = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const updated = chats.map(chat =>
        chat.id === chatId
            ? { ...chat, messages: [...chat.messages, { sender: 'admin', text: message, timestamp: timestamp }] }
            : chat
    );

    setChats(updated);
    setAdminInputs({ ...adminInputs, [chatId]: '' }); // Clear input for this chat thread
  };

    // Handle sending message on Enter key press for a specific chat thread
    const handleInputKeyPress = (e, chatId) => {
        if (e.key === 'Enter') {
            handleReply(chatId);
        }
    };


    // --- Styling ---

    // Style for the main heading "Live Chat with Students"
    const mainHeadingStyle = {
        fontSize: '1.8em',
        color: '#333333', // Dark grey color
        marginBottom: '20px', // Space below the main heading
        fontWeight: 600,
        textAlign: 'left', // Align heading to the left
    };

    // Style for the container of individual chat threads
    const chatThreadContainerStyle = {
        border: '1px solid #e0e0e0', // Light grey border
        padding: '20px', // Increased padding
        marginBottom: '25px', // More space between chat threads
        backgroundColor: '#ffffff', // White background
        borderRadius: '8px', // Rounded corners
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', // Subtle shadow
    };

    // Style for the heading within each chat thread (Student Name and Roll)
    const chatThreadHeadingStyle = {
         fontSize: '1.2em',
         color: '#1a237e', // Dark blue color
         marginBottom: '15px', // Space below the heading
         borderBottom: '1px solid #eeeeee', // Separator line
         paddingBottom: '10px', // Space between text and separator
         fontWeight: 'bold',
    };

    // Style for the message display area within each thread
    const messageAreaStyle = {
        marginBottom: '15px', // Space below messages and above input
        maxHeight: '250px', // Increased max height for chat history
        overflowY: 'auto', // Enable vertical scrolling
        paddingRight: '10px', // Add padding for scrollbar
    };

    // Style for individual message containers (for alignment)
    const messageContainerStyle = (sender) => ({
        display: 'flex',
        justifyContent: sender === 'student' ? 'flex-start' : 'flex-end', // Align student left, admin right
        marginBottom: '10px', // Space between messages
         alignItems: 'flex-end', // Align items to the bottom (for timestamp)
         maxWidth: '90%', // Limit container width to prevent stretching
         marginLeft: sender === 'student' ? '0' : 'auto', // Push admin messages to the right
         marginRight: sender === 'student' ? 'auto' : '0', // Push student messages to the left
    });

    // Style for admin identifier/avatar (optional, could add initials if student data includes it)
     const studentIdentifierStyle = {
        width: '30px',
        height: '30px',
        borderRadius: '50%',
        backgroundColor: '#e3f2fd', // Light blue background
        color: '#1a237e', // Dark blue text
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
        borderRadius: sender === 'student' ? '10px 10px 10px 0' : '10px 10px 0 10px', // Different border radius for sender
        maxWidth: '80%', // Limit bubble width
        wordBreak: 'break-word', // Break long words
         boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)', // Subtle shadow
         fontSize: '0.95em',
    });

     // Style for the sender name inside the bubble (optional)
      const senderNameStyle = {
         fontWeight: 'bold',
         marginRight: '5px',
      };

    // Style for the timestamp
     const timestampStyle = (sender) => ({
        fontSize: '0.75em', // Slightly smaller font size
        color: '#777777',
        marginTop: '5px', // Space above timestamp
         marginLeft: sender === 'student' ? '10px' : '0', // Space on the left for student timestamp
         marginRight: sender === 'admin' ? '10px' : '0', // Space on the right for admin timestamp
         flexShrink: 0, // Prevent shrinking
         whiteSpace: 'nowrap', // Prevent timestamp from wrapping
     });


    // Style for the input and send button container
    const inputAreaStyle = {
        display: 'flex',
        gap: '10px', // Space between input and button
        alignItems: 'center', // Vertically align items
        paddingTop: '10px', // Space above the input area
        borderTop: '1px solid #eeeeee', // Separator line
    };

    // Style for the reply input field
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


    // Style for the send button (consistent blue button style)
    const sendButtonStyle = {
        backgroundColor: '#1a73e8', // Blue color
        color: 'white', // White text color
        padding: '10px 20px', // Adjusted padding
        border: 'none',
        borderRadius: '4px', // Slightly rounded button corners
        cursor: 'pointer',
        fontSize: '1em', // Adjusted font size
        transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        flexShrink: 0, // Prevent shrinking
    };

    // Send button hover style
    const sendButtonHoverStyle = {
        backgroundColor: '#1558b8', // Darker blue on hover
        boxShadow: '0 3px 6px rgba(0, 0, 0, 0.15)',
    };

    // Send button active style
    const sendButtonActiveStyle = {
        backgroundColor: '#0b3c8a', // Even darker blue on active
        transform: 'scale(0.98)', // Slightly smaller on active
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
    };


  return (
    <AdminPageWrapper>
      <h2 style={mainHeadingStyle}>Live Chat with Students</h2> {/* Apply mainHeadingStyle */}

       {/* List of Chat Threads */}
       <div> {/* Container for chat threads (no specific style needed here maybe) */}
         {chats.map((chat) => (
           <div key={chat.id} style={chatThreadContainerStyle}> {/* Apply chat thread container style */}
             {/* Chat Thread Heading (Student Name and Roll) */}
             <h4 style={chatThreadHeadingStyle}>{chat.student} ({chat.roll})</h4> {/* Apply heading style */}

             {/* Message Display Area */}
             <div style={messageAreaStyle}> {/* Apply message area style */}
               {chat.messages.map((msg, i) => (
                  <div key={i} style={messageContainerStyle(msg.sender)}> {/* Apply message container style */}
                     {/* Optional: Student Identifier/Avatar */}
                     {msg.sender === 'student' && (
                          // In a real app, get initials from student data
                          <div style={studentIdentifierStyle}>
                              {chat.student.split(' ').map(n => n[0]).join('')}
                          </div>
                     )}

                     {/* Message Bubble and Timestamp */}
                     <div> {/* Wrapper for bubble and timestamp */}
                         <div style={messageBubbleStyle(msg.sender)}> {/* Apply message bubble style */}
                             {/* Optional: Display Sender Name in Bubble */}
                             {/* <span style={senderNameStyle}>{msg.sender === 'student' ? 'Student' : 'Admin'}: </span> */}
                             {msg.text}
                         </div>
                         <div style={timestampStyle(msg.sender)}>{msg.timestamp}</div> {/* Timestamp */}
                     </div>

                     {/* Optional: Admin Identifier/Avatar */}
                      {/* {msg.sender === 'admin' && (
                          <div style={adminIdentifierStyle}>
                              A
                          </div>
                      )} */}
                  </div>
               ))}
                {/* Empty div to scroll to the bottom */}
                <div ref={el => messagesEndRefs.current[chat.id] = el} />
             </div>

             {/* Input and Send Button Area */}
             <div style={inputAreaStyle}> {/* Apply input area style */}
               <input
                 type="text"
                 placeholder="Type reply..."
                 value={adminInputs[chat.id] || ''} // Use chat ID for input value
                 onChange={(e) => setAdminInputs({ ...adminInputs, [chat.id]: e.target.value })} // Use chat ID for input change
                  onKeyPress={(e) => handleInputKeyPress(e, chat.id)} // Pass chat ID to key press handler
                 style={inputFieldStyle} 
                  // Add focus effect (requires state or more complex CSS)
                  onFocus={(e) => Object.assign(e.currentTarget.style, inputFieldFocusStyle)}
                  onBlur={(e) => Object.assign(e.currentTarget.style, inputFieldStyle)} // Revert on blur
               />
               <button
                   onClick={() => handleReply(chat.id)} // Pass chat ID to handleReply
                   style={sendButtonStyle} 
                    // Add hover and active effects
                    onMouseOver={(e) => Object.assign(e.currentTarget.style, sendButtonHoverStyle)}
                    onMouseOut={(e) => Object.assign(e.currentTarget.style, sendButtonStyle)}
                    onMouseDown={(e) => Object.assign(e.currentTarget.style, sendButtonActiveStyle)}
                    onMouseUp={(e) => Object.assign(e.currentTarget.style, sendButtonHoverStyle)}
                    onTouchStart={(e) => Object.assign(e.currentTarget.style, sendButtonActiveStyle)}
                    onTouchEnd={(e) => Object.assign(e.currentTarget.style, sendButtonStyle)}
               >
                  Send {/* Button text */}
               </button>
             </div>
           </div>
         ))}
       </div>
    </AdminPageWrapper>
  );
};

export default ChatWithStudent;