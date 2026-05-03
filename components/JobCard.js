import React, { useState } from 'react';
import './JobCard.css';

function JobCard({ job }) {
  const [bookmarked, setBookmarked] = useState(false);

  return (
    <div className="job-card">
      <div className="job-info">
        <h3>{job.title}</h3>
        <p>{job.company} - {job.city}</p>
        <p>{job.salary}</p>
      </div>
      <button className="bookmark-btn" onClick={() => setBookmarked(!bookmarked)}>
        {bookmarked ? '★ Saved' : '☆ Save'}
      </button>
    </div>
  );
}

export default JobCard;