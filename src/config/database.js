const { Sequelize } = require('sequelize');

const getDatabaseConfig = () => {
  const config = {
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
  };

  const hasAllRequiredValues =
    config.database &&
    config.username &&
    typeof config.password === 'string' &&
    config.host;

  return { config, hasAllRequiredValues };
};

const { config, hasAllRequiredValues } = getDatabaseConfig();

const sequelize = hasAllRequiredValues
  ? new Sequelize(config.database, config.username, config.password, {
      host: config.host,
      port: config.port,
      dialect: 'postgres',
      logging: false,
      define: {
        underscored: true
      }
    })
  : null;

const connectDatabase = async () => {
  if (!sequelize) {
    console.warn('Database environment variables are incomplete. Skipping DB connection.');
    return;
  }

  await sequelize.authenticate();
  require('../models'); 
  await sequelize.sync();
  console.log('Database connection established successfully.');
};

module.exports = {
  sequelize,
  connectDatabase,
};
