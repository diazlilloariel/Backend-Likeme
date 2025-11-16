// db.js
const { Pool } = require("pg");

const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "irondead669", // Cambia esto por tu contraseña
  database: "likeme",
  port: 5432,
  allowExitOnIdle: true,
});

module.exports = pool;
