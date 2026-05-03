const express = require('express');
const router = express.Router();
const db = require('/db');

// Get all jobs
router.get('/jobs', (req, res) => {
  db.query('SELECT * FROM jobs', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Apply to a job
router.post('/apply', (req, res) => {
  const { jobId, name, email, resume } = req.body;

  const query = 'INSERT INTO applications (job_id, name, email, resume) VALUES (?, ?, ?, ?)';
  db.query(query, [jobId, name, email, resume], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ success: true, message: 'Application submitted successfully' });
  });
});

module.exports = router;
