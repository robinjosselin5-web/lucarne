import { afterAll } from "@jest/globals";
import database from "../../database/client";

afterAll(async () => {
  await database.end();
});
