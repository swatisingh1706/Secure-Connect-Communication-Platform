const { MongoClient } = require("mongodb");

let db;
let client;

const connectDB = async () => {
    try {
        client = new MongoClient(process.env.MONGO_URI);

        await client.connect();

        db = client.db(process.env.DB_NAME);

        // Ensure email addresses remain unique
        await db.collection("users").createIndex(
            { email: 1 },
            { unique: true }
        );

        console.log("MongoDB Connected Successfully!");
        return db;

    } catch (error) {
        console.error("Database Connection Failed:", error.message);
        process.exit(1);
    }
};

const getDB = () => {
    if (!db) {
        throw new Error("Database not connected");
    }

    return db;
};

module.exports = { connectDB, getDB };