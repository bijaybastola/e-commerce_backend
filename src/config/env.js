const validateEnv = () => {
  const requiredEnvVars = ['PORT'];
  const missingRequiredVars = requiredEnvVars.filter((key) => !process.env[key]);

  if (missingRequiredVars.length > 0) {
    throw new Error(`Missing required environment variables: ${missingRequiredVars.join(', ')}`);
  }

  const dbEnvVars = ['DB_HOST', 'DB_PORT', 'DB_NAME', 'DB_USER', 'DB_PASSWORD'];
  const presentDbVars = dbEnvVars.filter((key) => process.env[key]);

  if (presentDbVars.length > 0 && presentDbVars.length < dbEnvVars.length) {
    const missingDbVars = dbEnvVars.filter((key) => !process.env[key]);
    throw new Error(
      `Database environment is partially configured. Missing: ${missingDbVars.join(', ')}`
    );
  }

  const port = Number(process.env.PORT);

  if (!Number.isInteger(port) || port <= 0) {
    throw new Error('PORT must be a valid positive integer');
  }

  return {
    port,
    nodeEnv: process.env.NODE_ENV || 'development',
  };
};

module.exports = {
  validateEnv,
};
