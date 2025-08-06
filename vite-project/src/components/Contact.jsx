import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


const Contact = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);

    // Simulate sending...
    alert('Thank you for contacting us!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="w-screen h-screen bg-[#1F1E24] text-white p-10">

      <div className="max-w-lg mx-auto mt-16 bg-[#2D2C35] p-8 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold mb-6 text-center">Contact Us</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-[#1F1E24] border border-zinc-600 focus:outline-none"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-[#1F1E24] border border-zinc-600 focus:outline-none"
            required
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-[#1F1E24] border border-zinc-600 focus:outline-none resize-none"
            required
          ></textarea>

          <button
            type="submit"
            className="w-full bg-[#6556CD] hover:bg-[#574dd3] transition py-2 rounded text-white font-bold"
          >
            Send Message
          </button>
        </form>

        <p
          onClick={() => navigate(-1)}
          className="mt-4 text-center text-sm text-zinc-400 cursor-pointer hover:text-white"
        >
          ← Go Back
        </p>
      </div>
    </div>
  );
};

export default Contact;
