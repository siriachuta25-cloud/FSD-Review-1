import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // React Router navigation

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const navigate = useNavigate(); // Initialize navigation

  const handleLogin = (e) => {
    e.preventDefault();

    const loginData = { email, password };

    fetch('http://localhost:8080/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(loginData),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setMessage('Login successful! Redirecting...');
          setTimeout(() => {
            navigate('/components/Home'); // Redirect to home
          }, 1500);
        } else {
          setMessage(data.message || 'Invalid email or password.');
        }
      })
      .catch((error) => {
        console.error('Login error:', error);
        setMessage('An error occurred during login.');
      });
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();

    fetch('http://localhost:8080/api/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setMessage('Password reset email sent! Please check your inbox.');
        } else {
          setMessage(data.message || 'Error sending password reset email.');
        }
      })
      .catch((error) => {
        console.error('Forgot password error:', error);
        setMessage('An error occurred during password recovery.');
      });
  };

  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <h2 style={styles.heading}>
          {isForgotPassword ? 'Forgot Password' : 'Login'}
        </h2>

        {isForgotPassword ? (
          <form onSubmit={handleForgotPassword}>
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
            <button type="submit" style={styles.button}>Submit</button>
          </form>
        ) : (
          <form onSubmit={handleLogin}>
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
            <button type="submit" style={styles.button}>Login</button>
          </form>
        )}

        {message && <p style={styles.message}>{message}</p>}

        <div style={styles.forgotPassword}>
          {isForgotPassword ? (
            <p style={styles.link} onClick={() => setIsForgotPassword(false)}>
              Back to Login
            </p>
          ) : (
            <p style={styles.link} onClick={() => setIsForgotPassword(true)}>
              Forgot Password?
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    backgroundImage: 'url("/book2.jpg")', // Make sure the image is in public/
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    width: '100vw',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  formBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: '30px',
    borderRadius: '12px',
    width: '100%',
    maxWidth: '500px',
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
  forgotPassword: {
    marginTop: '10px',
    textAlign: 'center',
  },
  link: {
    color: '#007bff',
    textDecoration: 'none',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};

export default Login;
