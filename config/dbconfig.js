import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

export const collectionName = "todo";

const client = new MongoClient(process.env.MONGODB_URL);

export const connect = async () => {
  try {
    const connection = await client.connect();
    return connection.db(process.env.DB_NAME);
  } catch (error) {
    console.log("DB Connection Error:", error);
  }
};
