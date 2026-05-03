import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './ApplyForm.css'; // Import the CSS file

function ApplyForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const { job } = location.state || {};

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    resume: '',
    location: '',
    experience: '',
    techStack: '',
  });

  if (!job) {
    return <p>No job selected. Please go back and select a job.</p>;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Applied to ${job.title} successfully!\nDetails: ${JSON.stringify(formData, null, 2)}`);
    navigate('/');
  };

  return (
    <div className="apply-form-container">
      <h2>Apply for {job.title}</h2>
      <form onSubmit={handleSubmit} className="apply-form">
        <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
        <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
        <input name="email" placeholder="Email" type="email" value={formData.email} onChange={handleChange} required />
        <input name="resume" placeholder="Resume Link" value={formData.resume} onChange={handleChange} required />
        <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
        <input name="experience" placeholder="Years of Experience" value={formData.experience} onChange={handleChange} required />
        <input name="techStack" placeholder="Interested Tech Stack" value={formData.techStack} onChange={handleChange} required />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default ApplyForm;
