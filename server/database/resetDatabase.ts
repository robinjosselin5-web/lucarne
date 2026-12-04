import fs from "node:fs";
import path from "node:path";
import mysql from "mysql2/promise";

const schemaPath = path.join(__dirname, "schema.sql");

// Efface la base DB_NAME et la recrée à partir du schéma.
// Utilisée par `npm run db:reset` et par les tests.
export const resetDatabase = async () => {
  const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, NODE_ENV } =
    process.env;

  if (NODE_ENV === "production") {
    throw new Error("Le reset de la base est interdit en production");
  }
  if (!DB_NAME) {
    throw new Error("DB_NAME manquant");
  }

  const connection = await mysql.createConnection({
    host: DB_HOST,
    port: Number(DB_PORT),
    user: DB_USER,
    password: DB_PASSWORD,
    multipleStatements: true,
  });

  try {
    const dbName = mysql.escapeId(DB_NAME);
    const sql = fs.readFileSync(schemaPath, "utf8");

    await connection.query(`DROP DATABASE IF EXISTS ${dbName}`);
    await connection.query(`CREATE DATABASE ${dbName}`);
    await connection.query(`USE ${dbName}`);
    await connection.query(sql);
  } finally {
    await connection.end();
  }
};
