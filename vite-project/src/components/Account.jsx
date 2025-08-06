import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Account = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [isLogin, setIsLogin] = useState(true); // toggle login/signup

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // You can send this data to a backend here
    console.log(`${isLogin ? 'Logging in' : 'Signing up'} with:`, formData);

    // Simulate success
    alert(`${isLogin ? 'Logged in' : 'Account created'} successfully!`);
    navigate('/');
  };

  return (
    <div className="w-screen h-screen bg-[#1F1E24] text-white p-10">

      <div className="max-w-md mx-auto mt-20 bg-[#2D2C35] p-8 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          {isLogin ? 'Login to Account' : 'Create Account'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-[#1F1E24] border border-zinc-600 focus:outline-none"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-[#1F1E24] border border-zinc-600 focus:outline-none"
            required
          />

          <button
            type="submit"
            className="w-full bg-[#6556CD] hover:bg-[#574dd3] transition py-2 rounded text-white font-bold"
          >
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <p
          onClick={() => setIsLogin(!isLogin)}
          className="mt-4 text-center text-sm text-zinc-400 cursor-pointer hover:text-white"
        >
          {isLogin ? "Don't have an account? Create one" : 'Already have an account? Login'}
        </p>
        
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

export default Account;
