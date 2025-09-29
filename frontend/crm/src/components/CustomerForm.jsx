import React, { useState } from 'react';
import API from '../api/api';

export default function CustomerForm(){
  const [form, setForm] = useState({ name:'', company:'', email:'', phone:'', notes:'' });

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/customers', form);
      setForm({ name:'', company:'', email:'', phone:'', notes:'' });
      window.dispatchEvent(new Event('customer_changed')); // simple pub-sub
    } catch (err) {
      alert(err.response?.data?.msg || 'Error creating customer');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required/>
      <input name="company" value={form.company} onChange={handleChange} placeholder="Company"/>
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required/>
      <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone"/>
      <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Notes"/>
      <button type="submit">Add Customer</button>
    </form>
  );
}
