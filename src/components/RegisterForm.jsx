import React from 'react';
import useForm from '../hooks/formHooks';

const RegisterForm = () => {
  const initValues = {
    username: "",
    email: "",
    password: "",
  };

  const doRegister = () => {
    console.log('Register inputs:', inputs);
    // TODO: add registration functionalities here
    alert(`Registration attempt:\nUsername: ${inputs.username}\nEmail: ${inputs.email}\nPassword: ${inputs.password}`);
  };

  const { inputs, handleInputChange, handleSubmit } = useForm(
    doRegister,
    initValues
  );

  return (
    <div style={styles.container}>
      <h1>Register</h1>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label htmlFor="registeruser" style={styles.label}>Username</label>
          <input
            name="username"
            type="text"
            id="registeruser"
            value={inputs.username}
            onChange={handleInputChange}
            autoComplete="username"
            style={styles.input}
            placeholder="Enter username"
          />
        </div>
        <div style={styles.formGroup}>
          <label htmlFor="registeremail" style={styles.label}>Email</label>
          <input
            name="email"
            type="email"
            id="registeremail"
            value={inputs.email}
            onChange={handleInputChange}
            autoComplete="email"
            style={styles.input}
            placeholder="Enter email"
          />
        </div>
        <div style={styles.formGroup}>
          <label htmlFor="registerpassword" style={styles.label}>Password</label>
          <input
            name="password"
            type="password"
            id="registerpassword"
            value={inputs.password}
            onChange={handleInputChange}
            autoComplete="new-password"
            style={styles.input}
            placeholder="Enter password"
          />
        </div>
        <button type="submit" style={styles.button}>Register</button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '400px',
    margin: '0 auto',
    padding: '20px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontWeight: '600',
    fontSize: '14px',
  },
  input: {
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '16px',
  },
  button: {
    padding: '12px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '10px',
  },
};

export default RegisterForm;
