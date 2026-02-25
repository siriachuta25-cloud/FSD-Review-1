import React, { useState } from 'react';

function Registration() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const userDTO = {
      name: name,
      email: email,
      password: password,
      confirmPassword: confirmPassword,
    };

    fetch('http://localhost:8080/api/registration', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userDTO),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setMessage('Registration successful! Please log in.');
          setTimeout(() => {
            window.location.href = '/components/login';
          }, 2000);
        } else {
          setMessage(data.message || 'Registration failed.');
          if (data.message && data.message.toLowerCase().includes('already registered')) {
            setTimeout(() => {
              window.location.href = '/components/login';
            }, 2000);
          }
        }
      })
      .catch((error) => {
        console.error('Error:', error);
        setMessage('An error occurred during registration.');
      });
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <div style={styles.formBox}>
          <h2 style={styles.heading}>Registration Form</h2>
          <form onSubmit={handleSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={styles.input}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={styles.input}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={styles.input}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                style={styles.input}
              />
            </div>
            <button type="submit" style={styles.button}>Register</button>
          </form>
          {message && <p style={styles.message}>{message}</p>}
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100vw', // Full screen width
    height: '100vh', // Full viewport height
    padding: '20px',
    boxSizing: 'border-box',
    backgroundColor: '#f0f0f0', // Optional, just for better contrast with the form
    overflow: 'hidden', // Prevent scrolling
  },
  container: {
    backgroundImage: 'url("/public/book2.jpg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    width: '100vw',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Optional, adds a semi-transparent overlay for better text contrast
  },
  formBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: '30px',
    borderRadius: '12px',
    width: '100%',
    maxWidth: '800px', // Limits the form width to 800px on large screens
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
  },
  heading: {
    textAlign: 'center',
    marginBottom: '20px',
  },
  formGroup: {
    marginBottom: '15px',
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    fontWeight: 'bold',
    marginBottom: '5px',
  },
  input: {
    padding: '8px',
    borderRadius: '5px',
    border: '1px solid #ccc',
  },
  button: {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '10px 0',
    width: '100%',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background-color 0.3s ease',
  },
  message: {
    marginTop: '10px',
    fontWeight: 'bold',
    color: 'green',
    textAlign: 'center',
  },
};

export default Registration;