import React, { useState } from 'react';
import { motion } from 'framer-motion';

const initialState = { name: '', email: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setStatus('');
  };

  const validate = () => {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in all fields.');
      return false;
    }
    // Simple email regex
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      return false;
    }
    return true;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!validate()) return;
    // EmailJS integration (user must add their own service ID, template ID, and user ID)
    // Example:
    // import emailjs from 'emailjs-com';
    // emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form, 'YOUR_USER_ID')
    //   .then(() => setStatus('Message sent!'), () => setError('Failed to send.'));
    setStatus('Message sent! (EmailJS integration required)');
    setForm(initialState);
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <h2>Contact</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 18 }} aria-label="Contact form">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          aria-label="Your Name"
          required
          style={{ padding: 10, borderRadius: 8, border: '1px solid #00bfff', fontSize: 16 }}
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          aria-label="Your Email"
          required
          style={{ padding: 10, borderRadius: 8, border: '1px solid #00bfff', fontSize: 16 }}
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          aria-label="Your Message"
          required
          rows={5}
          style={{ padding: 10, borderRadius: 8, border: '1px solid #00bfff', fontSize: 16 }}
        />
        <button
          type="submit"
          style={{ background: '#00bfff', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 'bold', fontSize: 18, cursor: 'pointer', marginTop: 8 }}
          aria-label="Send message"
        >
          Send
        </button>
        {error && <div style={{ color: '#ff5252', fontWeight: 'bold' }}>{error}</div>}
        {status && <div style={{ color: '#00bfae', fontWeight: 'bold' }}>{status}</div>}
      </form>
    </motion.section>
  );
};

export default Contact; 