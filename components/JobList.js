import React from 'react';

function JobList({ jobs, onApply }) {
  return (
    <div>
      {jobs.map((job) => (
        <div key={job.id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
          <h3>{job.title}</h3>
          <p>Company: {job.company}</p>
          <p>Location: {job.city}</p>
          <p>Salary: {job.salary}</p>
          <button onClick={() => onApply(job)}>Apply</button>
        </div>
      ))}
    </div>
  );
}

export default JobList;
