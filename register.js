import React, { useState } from 'react';
import axios from 'axios';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/users/register', form);
      alert('User Registered Successfully!');
    } catch (err) {
      alert(err.response.data);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input type="text" placeholder="Name" onChange={(e) => setForm({...form, name: e.target.value})} required />
      <input type="email" placeholder="Email" onChange={(e) => setForm({...form, email: e.target.value})} required />
      <input type="password" placeholder="Password" onChange={(e) => setForm({...form, password: e.target.value})} required />
      <button type="submit">Register</button>
    </form>
  );
};

export default Register;
