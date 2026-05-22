require('dotenv').config();

const app = require('./app');
const { validateEnv } = require('./config/env');
const { connectDatabase } = require('./config/database');
const env = validateEnv();
const PORT = env.port;

const startServer = async () => {
  try {
    await connectDatabase();
  } catch (error) {
    console.warn(`Database connection failed: ${error.message}`);
    console.warn('Continuing startup without an active database connection.');
  }

  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
};

startServer();
