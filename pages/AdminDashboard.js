import React from 'react';

function AdminDashboard() {
  const jobRequests = [
    { id: 1, title: 'Internship - React', approved: false },
    { id: 2, title: 'SDE I - Node.js', approved: true }
  ];

  const approveJob = (id) => {
    alert(`Job with ID ${id} approved.`);
    // Normally, call backend API here
  };

  return (
    <div className="container">
      <h2>Admin Job Approvals</h2>
      {jobRequests.map((job) => (
        <div key={job.id} style={{ padding: 10, border: '1px solid #ccc', marginBottom: 10 }}>
          <h4>{job.title}</h4>
          <p>Status: {job.approved ? 'Approved ✅' : 'Pending ⏳'}</p>
          {!job.approved && (
            <button onClick={() => approveJob(job.id)}>Approve</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;
