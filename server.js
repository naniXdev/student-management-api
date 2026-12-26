
const express = require('express');

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Import student routes
const studentRoutes = require('./routes/studentRoutes');
console.log('Imported routes:', studentRoutes);
console.log('Routes type:', typeof studentRoutes);

// Home route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Student Management API!'
  });
});

// Student routes
app.use('/api/students', studentRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
