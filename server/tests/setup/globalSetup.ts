import "./env";
import { resetDatabase } from "../../database/resetDatabase";

export default async () => {
  await resetDatabase();
};
