require('dotenv').config();

const baseConfig = {
  dialect: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT, 10),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
};

module.exports = {
  production: {
    ...baseConfig,
    migrationStorage: 'sequelize',
    logging: false,
  },
  development: {
    ...baseConfig,
    migrationStorage: 'sequelize',
  },
  test: {
    ...baseConfig,
    migrationStorage: 'sequelize',
  },
  local: {
    ...baseConfig,
    migrationStorage: 'sequelize',
  },
};
