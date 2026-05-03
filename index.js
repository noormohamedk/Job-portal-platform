const express = require('express');
const app = express();
const cors = require('cors');
const jobRoutes = require('./routes/jobs');

app.use(cors());
app.use(express.json());

app.use('/', jobRoutes);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
