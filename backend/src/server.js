const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const { sequelize } = require('./db');
const authRoutes = require('./routes/auth');
const issueRoutes = require('./routes/issues');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Issue Tracker API (SQLite)' });
});

app.use('/api/auth', authRoutes);
app.use('/api/issues', issueRoutes);

// Initialize SQL database and then start server
sequelize
  .sync()
  .then(() => {
    console.log('Connected to SQLite (via Sequelize) and synced models');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database connection error', err);
    process.exit(1);
  });

