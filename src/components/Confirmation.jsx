import React from 'react';

const Confirmation = ({ message = "Your booking was successful." }) => {
  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <div style={styles.alertBox}>
          <h4 style={styles.heading}>Success!</h4>
          <p>{message}</p>
        </div>
        <a href="/" style={styles.button}>Back to Home</a>
      </div>
    </div>
  );
};

const styles = {
  body: {
    backgroundColor: '#f8f9fa',
    textAlign: 'center',
    minHeight: '100vh',
    paddingTop: '5rem',
    fontFamily: 'sans-serif',
  },
  container: {
    maxWidth: '500px',
    margin: '0 auto',
    padding: '2rem',
  },
  alertBox: {
    backgroundColor: '#d4edda',
    color: '#155724',
    border: '1px solid #c3e6cb',
    borderRadius: '0.375rem',
    padding: '1.5rem',
    marginBottom: '1.5rem',
  },
  heading: {
    marginBottom: '1rem',
  },
  button: {
    display: 'inline-block',
    backgroundColor: '#007bff',
    color: 'white',
    padding: '0.75rem 1.5rem',
    borderRadius: '0.375rem',
    textDecoration: 'none',
    fontWeight: 'bold',
    transition: 'background-color 0.3s ease',
  },
};

export default Confirmation;