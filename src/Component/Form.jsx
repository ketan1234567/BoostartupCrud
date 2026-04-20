import React, { useState } from 'react';
import './Form.css'; // Make sure to create this CSS file in the same folder
import axios from 'axios';

// --- Icons (Inline SVG so you don't need external libraries) ---
const IconRocket = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
  </svg>
);

const IconCheck = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const Spinner = () => (
  <div className="spinner"></div>
);

// --- Main Component ---
export const Form = () => {
  const [formData, setFormData] = useState({
    fname: '',
    lname: '',
    email: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // --- Handlers ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear specific error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fname.trim()) newErrors.fname = "fname is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.lname.trim()) newErrors.lname = "lname is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validate()) return;

  setIsSubmitting(true);

  try {
    console.log(formData);

    const response = await axios.post(
      'http://localhost:3000/students',
      formData
    );

   // console.log(response.data);

    setIsSuccess(true); // ✅ only if API success

  } catch (error) {
    console.error("API Error:", error);
    alert("Failed to submit data"); // or set error state

  } finally {
    setIsSubmitting(false); // ✅ always runs
  }
};

  const handleReset = () => {
    setIsSuccess(false);
    setFormData({ fname: '', lname: '', email: '' });
  };

  // --- Render Success State ---
  if (isSuccess) {
    return (
      <div className="form-container">
        <div className="form-card">
          <div className="success-wrapper">
            <div className="success-icon-bg"><IconCheck /></div>
            <h2 className="form-title">You're on the list!</h2>
            <p className="form-subtitle">
              Thanks {formData.fname.split('')[0]}, we've received your application.
            </p>
            <button className="submit-btn secondary" onClick={handleReset}>
              Submit Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- Render Form State ---
  return (
    <div className="form-container">
      <div className="form-card">
        
        {/* Header */}
        <div className="form-header">
          <div className="logo-icon"><IconRocket /></div>
          <h1 className="form-title">Boost Your Startup</h1>
          <p className="form-subtitle">Join the platform helping 10,000+ founders scale faster.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          
          {/* Full Name */}
          <div className="input-group">
            <label htmlFor="fname">First Name</label>
            <input
              type="text"
              id="fname"
              name="fname"
              placeholder="e.g. Alex Morgan"
              value={formData.fname}
              onChange={handleChange}
              className={errors.fullName ? 'input-error' : ''}
            />
            {errors.fname && <span className="error-text">{errors.fname}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="lname">Last Name</label>
            <input
              type="text"
              id="lname"
              name="lname"
              placeholder="Startup Inc."
              value={formData.lname}
              onChange={handleChange}
              className={errors.company ? 'input-error' : ''}
            />
            {errors.lname && <span className="error-text">{errors.lname}</span>}
          </div>

          {/* Email */}
          <div className="input-group">
            <label htmlFor="email">Work Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="alex@company.com"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          {/* Company Name */}
          

          {/* Team Size */}
          {/* <div className="input-group">
            <label htmlFor="employees">Team Size</label>
            <select
              id="employees"
              name="employees"
              value={formData.employees}
              onChange={handleChange}
              className={errors.employees ? 'input-error' : ''}
            >
              <option value="" disabled>Select size</option>
              <option value="1">Just me</option>
              <option value="2-10">2-10 employees</option>
              <option value="11-50">11-50 employees</option>
              <option value="50+">50+ employees</option>
            </select>
            {errors.employees && <span className="error-text">{errors.employees}</span>}
          </div> */}

          {/* Message */}
          {/* <div className="input-group">
            <label htmlFor="message">How can we help? (Optional)</label>
            <textarea
              id="message"
              name="message"
              rows="3"
              placeholder="Tell us about your goals..."
              value={formData.message}
              onChange={handleChange}
            ></textarea>
          </div> */}

          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting ? <><Spinner /> Launching...</> : <>Get Started Free &rarr;</>}
          </button>
        </form>


      </div>
    </div>
  );
};