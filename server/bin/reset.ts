import "dotenv/config";

import fs from "node:fs";
import path from "node:path";
import mysql from "mysql2/promise";

const schema = path.join(__dirname, "../database/schema.sql");
const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, NODE_ENV } =
  process.env;

const reset = async () => {
  if (NODE_ENV === "production") {
    throw new Error("db:reset est interdit en production");
  }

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

    await database.query(`drop database if exists ${dbName}`);
    await database.query(`create database ${dbName}`);
    await database.query(`use ${dbName}`);
    await database.query(sql);

    console.info(`${DB_NAME} recréée 🔄`);
  } finally {
    await database.end();
  }
};

reset().catch((err: Error) => {
  console.error("Échec du reset :", err.message);
  process.exit(1);
});
