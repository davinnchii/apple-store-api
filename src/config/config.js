require('dotenv').config();

const DB_URI = process.env.DB_URL || process.env.DATABASE_URL;
const useSsl = process.env.DB_SSL !== 'false';

const settings = {
  url: DB_URI,
  dialect: 'postgres',
  // Required so serverless bundlers (Vercel) include the pg driver.
  dialectModule: require('pg'),
  logging: false,
  pool: { max: 2, min: 0, idle: 10000 },
  dialectOptions: useSsl
    ? { ssl: { require: true, rejectUnauthorized: false } }
    : {},
};

module.exports = {
  development: { ...settings },
  test: { ...settings },
  production: { ...settings },
};
