import dotenv from "dotenv";
dotenv.config();
import { MongoClient } from "mongodb";

const url = process.env.MONGO_URI;
if (!url) throw new Error("MONGO_URI is not defined in .env");

const dbName = "node-project";
export const collectionName = "todo";

export const connection = async () => {
    try {
        const client = new MongoClient(url);
        await client.connect();
        return client.db(dbName);
    } catch (err) {
        console.error("MongoDB connection failed:", err);
        throw err;
    }
};
