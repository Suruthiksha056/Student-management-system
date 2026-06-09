import { useState } from 'react';
import StudentPageWrapper from './StudentPageWrapper.jsx';
import axios from 'axios';

const RaiseTicket = () => {
  const [ticket, setTicket] = useState({
    issueType: '',
    description: '',
    priority: '',
    studentRoll: '',
  });

  const issueTypes = [
    'Academic', 'Login', 'Hostel Issues', 'Network',
    'Bus Issues', 'Software Installation', 'Hardware Request',
    'Lab Access', 'Others'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTicket({ ...ticket, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Get roll number from localStorage (saved during login)
    const rollNumber = localStorage.getItem('rollNumber');

    if (!ticket.issueType || !ticket.description || !ticket.priority || !rollNumber) {
      alert('Please fill all the fields.');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/ticket/raise', {
        ...ticket,
        studentRoll: rollNumber
      });
      alert('Ticket submitted successfully!');
      setTicket({ issueType: '', description: '', priority: '', studentRoll: '' });
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        alert(err.response.data.message);
      } else {
        alert('Failed to submit ticket. Please try again.');
      }
    }
  };

  const contentContainerStyle = {};

  const headingStyle = {
    fontSize: '1.8em',
    color: '#333333',
    marginBottom: '20px',
    fontWeight: 600,
    textAlign: 'left',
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
    marginTop: '15px',
  };

  const formFieldStyle = {
    width: '100%',
    padding: '12px 15px',
    marginBottom: '20px',
    border: '1px solid #cccccc',
    borderRadius: '4px',
    fontSize: '1em',
    boxSizing: 'border-box',
    alignSelf: 'stretch',
    backgroundColor: '#ffffff',
  };

  const radioGroupStyle = {
    marginBottom: '20px',
    display: 'flex',
    gap: '15px',
    alignItems: 'center',
  };

  const radioLabelStyle = {
    display: 'flex',
    alignItems: 'center',
    fontSize: '1em',
    color: '#555555',
    cursor: 'pointer',
  };

  const radioInputStyle = {
    marginRight: '5px',
    cursor: 'pointer',
  };

  const submitButtonStyle = {
    backgroundColor: '#0d47a1',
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

  const submitButtonHoverStyle = {
    backgroundColor: '#0b3c8a',
    boxShadow: '0 3px 6px rgba(0, 0, 0, 0.15)',
  };

  const submitButtonActiveStyle = {
    backgroundColor: '#082a6e',
    transform: 'scale(0.99)',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
  };

  return (
    <StudentPageWrapper>
      <div style={contentContainerStyle}>
        <h2 style={headingStyle}>Raise New Ticket</h2>
        <form style={formStyle} onSubmit={handleSubmit}>
          <label style={labelStyle} htmlFor="issueType">Issue Type</label>
          <select
            id="issueType"
            name="issueType"
            value={ticket.issueType}
            onChange={handleChange}
            style={formFieldStyle}
          >
            <option value="">Select Issue Type</option>
            {issueTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          <label style={labelStyle} htmlFor="description">Issue Description</label>
          <textarea
            id="description"
            name="description"
            value={ticket.description}
            onChange={handleChange}
            placeholder="Describe your issue in detail"
            rows={4}
            style={{ ...formFieldStyle, resize: 'vertical' }}
          />

          <label style={labelStyle}>Priority</label>
          <div style={radioGroupStyle}>
            <label style={radioLabelStyle}>
              <input type="radio" name="priority" value="High" checked={ticket.priority === 'High'} onChange={handleChange} style={radioInputStyle} /> High
            </label>
            <label style={radioLabelStyle}>
              <input type="radio" name="priority" value="Medium" checked={ticket.priority === 'Medium'} onChange={handleChange} style={radioInputStyle} /> Medium
            </label>
            <label style={radioLabelStyle}>
              <input type="radio" name="priority" value="Low" checked={ticket.priority === 'Low'} onChange={handleChange} style={radioInputStyle} /> Low
            </label>
          </div>

          <button
            type="submit"
            style={submitButtonStyle}
            onMouseOver={(e) => Object.assign(e.currentTarget.style, submitButtonHoverStyle)}
            onMouseOut={(e) => Object.assign(e.currentTarget.style, submitButtonStyle)}
            onMouseDown={(e) => Object.assign(e.currentTarget.style, submitButtonActiveStyle)}
            onMouseUp={(e) => Object.assign(e.currentTarget.style, submitButtonHoverStyle)}
            onTouchStart={(e) => Object.assign(e.currentTarget.style, submitButtonActiveStyle)}
            onTouchEnd={(e) => Object.assign(e.currentTarget.style, submitButtonStyle)}
          >
            Submit Ticket
          </button>
        </form>
      </div>
    </StudentPageWrapper>
  );
};

export default RaiseTicket;