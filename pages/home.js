import React, { useState } from 'react';
import JobList from '../components/JobList';
import Pagination from '../components/Pagination';
import Login from '../components/Login';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const allJobs = [
    { id: 1, title: 'Frontend Developer', company: 'ABC Corp', city: 'Chennai', salary: '₹5 LPA' },
    { id: 2, title: 'Backend Developer', company: 'XYZ Ltd', city: 'Bangalore', salary: '₹6 LPA' },
    { id: 3, title: 'Full Stack Engineer', company: 'TechSoft', city: 'Hyderabad', salary: '₹7 LPA' },
    { id: 4, title: 'DevOps Engineer', company: 'CloudGen', city: 'Pune', salary: '₹6.5 LPA' },
    { id: 5, title: 'UI/UX Designer', company: 'DesignX', city: 'Delhi', salary: '₹5.5 LPA' }
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 3;
  const indexOfLast = currentPage * jobsPerPage;
  const indexOfFirst = indexOfLast - jobsPerPage;
  const currentJobs = allJobs.slice(indexOfFirst, indexOfLast);

  const handleApplyClick = (job) => {
    navigate(`/apply/${job.id}`, { state: { job } });
  };

  return (
    <div className="container">
      <Login />
      <h2>Available Jobs</h2>
      <JobList jobs={currentJobs} onApply={handleApplyClick} />
      <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(allJobs.length / jobsPerPage)}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default Home;
