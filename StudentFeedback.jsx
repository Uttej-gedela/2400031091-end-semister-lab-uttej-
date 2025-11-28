import React, { useState } from 'react';

const StudentFeedback = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [feedbackFocused, setFeedbackFocused] = useState(false);

  const styles = {
    container: {
      maxWidth: '500px',
      margin: '50px auto',
      padding: '30px',
      borderRadius: '10px',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
      backgroundColor: '#fff',
      fontFamily: 'Arial, sans-serif',
    },
    heading: {
      textAlign: 'center',
      marginBottom: '25px',
      color: '#333',
      fontSize: '1.8rem',
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      fontWeight: 'bold',
      color: '#555',
    },
    input: (focused) => ({
      width: '100%',
      padding: '10px 12px',
      marginBottom: '20px',
      borderRadius: '6px',
      border: focused ? '1px solid #007BFF' : '1px solid #ccc',
      boxShadow: focused ? '0 0 5px rgba(0, 123, 255, 0.3)' : 'none',
      fontSize: '1rem',
      outline: 'none',
      transition: 'border 0.3s, box-shadow 0.3s',
    }),
    textarea: (focused) => ({
      width: '100%',
      padding: '10px 12px',
      borderRadius: '6px',
      border: focused ? '1px solid #007BFF' : '1px solid #ccc',
      boxShadow: focused ? '0 0 5px rgba(0, 123, 255, 0.3)' : 'none',
      fontSize: '1rem',
      resize: 'vertical',
      outline: 'none',
      transition: 'border 0.3s, box-shadow 0.3s',
      marginBottom: '20px',
    }),
    button: {
      width: '100%',
      padding: '10px 0',
      borderRadius: '6px',
      border: 'none',
      backgroundColor: '#007BFF',
      color: '#fff',
      fontSize: '1rem',
      cursor: 'pointer',
      transition: 'background-color 0.3s',
    },
    buttonHover: {
      backgroundColor: '#0056b3',
    },
  };

  const handleSubmit = () => {
    if (!email || !password || !feedback) {
      alert('Please enter all fields!');
    } else {
      alert('Successfully submitted!');
      // Optionally reset form
      setEmail('');
      setPassword('');
      setFeedback('');
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Student Feedback</h1>

      <div>
        <label htmlFor="email" style={styles.label}>Email address</label>
        <input
          type="email"
          id="email"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={() => setEmailFocused(true)}
          onBlur={() => setEmailFocused(false)}
          style={styles.input(emailFocused)}
        />
      </div>

      <div>
        <label htmlFor="password" style={styles.label}>Password</label>
        <input
          type="password"
          id="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onFocus={() => setPasswordFocused(true)}
          onBlur={() => setPasswordFocused(false)}
          style={styles.input(passwordFocused)}
        />
      </div>

      <div>
        <label htmlFor="feedback" style={styles.label}>Feedback</label>
        <textarea
          id="feedback"
          rows="4"
          placeholder="Enter your feedback"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          onFocus={() => setFeedbackFocused(true)}
          onBlur={() => setFeedbackFocused(false)}
          style={styles.textarea(feedbackFocused)}
        ></textarea>
      </div>

      <button
        type="button"
        style={styles.button}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = styles.buttonHover.backgroundColor)}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = styles.button.backgroundColor)}
        onClick={handleSubmit}
      >
        Submit
      </button>
    </div>
  );
};

export default StudentFeedback;
