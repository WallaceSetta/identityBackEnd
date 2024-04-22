const { Pool } = require("pg");
require("dotenv").config();

const config = {
  user: process.env.DB_USER_PESSOA,
  host: process.env.DB_WRITE_HOST_PESSOA,
  database: process.env.DB_DATABASE_PESSOA,
  password: process.env.DB_PASSWORD_PESSOA,
  port: process.env.DB_PORT_PESSOA,
  max: 10,
  idleTimeoutMillis: 5000,
  connectionTimeoutMillis: 10000,
};
const client = new Pool(config);

client.connect().catch((error) => {
  console.log(
    `Não foi possível realizar a conexão com o banco de dados! ${error}`
  );
});

module.exports = {
  query: (text, params) => client.query(text, params),
};
