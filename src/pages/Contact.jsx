import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    // Yahan apni EmailJS IDs daalein
    emailjs.sendForm('service_c4y4yio', 'template_polbojt', form.current, 'nPrnUS_2M0ZodkQW7')
      .then(() => {
        alert("Message Sent! Kapil will contact you soon.");
        form.current.reset();
      }, (error) => {
        alert("Error: Check your EmailJS keys.");
      });
  };

  return (
    <div className="page-container" style={{ 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      backgroundImage: 'linear-gradient(rgba(3,7,18,0.9), rgba(3,7,18,0.9)), url("https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=1470")'
    }}>
      <div className="custom-card" style={{ width: '90%', maxWidth: '600px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '40px', fontWeight: '900', fontStyle: 'italic', marginBottom: '10px' }}>GET IN TOUCH.</h1>
        <p style={{ color: '#94a3b8', marginBottom: '30px', fontSize: '14px' }}>📍 Nagpur, Maharashtra | ✉️ shelke.kapil224@gmail.com</p>
        
        <form ref={form} onSubmit={sendEmail} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', gap: '20px' }}>
            <input name="user_name" style={{ flex: 1, padding: '15px', borderRadius: '15px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', outline: 'none' }} placeholder="Your Name" required />
            <input name="user_email" style={{ flex: 1, padding: '15px', borderRadius: '15px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', outline: 'none' }} placeholder="Email Address" required />
          </div>
          <input name="subject" style={{ padding: '15px', borderRadius: '15px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', outline: 'none' }} placeholder="Subject" />
          <textarea name="message" style={{ height: '150px', padding: '15px', borderRadius: '15px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', outline: 'none', resize: 'none' }} placeholder="Your Message" required />
          <button type="submit" className="pro-button">SEND MESSAGE</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;