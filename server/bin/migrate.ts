import "dotenv/config";

import fs from "node:fs";
import path from "node:path";
import mysql from "mysql2/promise";

const schema = path.join(__dirname, "../database/schema.sql");
const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

const migrate = async () => {
  const database = await mysql.createConnection({
    host: DB_HOST,
    port: Number(DB_PORT),
    user: DB_USER,
    password: DB_PASSWORD,
    multipleStatements: true,
  });

  try {
    const dbName = mysql.escapeId(DB_NAME as string);
    const sql = fs.readFileSync(schema, "utf8");

    await database.query(`create database if not exists ${dbName}`);
    await database.query(`use ${dbName}`);
    await database.query(sql);

    console.info(`${DB_NAME} migrée 🆙`);
  } finally {
    await database.end();
  }
};

migrate().catch((err: Error) => {
  console.error("Échec de la migration :", err.message);
  process.exit(1);
});
