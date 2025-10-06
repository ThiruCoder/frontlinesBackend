import mongoose from "mongoose";

const URI = 'mongodb+srv://kanakaVastra:kanakaVastra12@cluster0.m6wqdrr.mongodb.net/';
const DatabaseConnection = () => {
    try {
        if (!URI) {
            throw new Error("MongoDB URI is not defined in environment variables");
        }
        const connect = mongoose.connect(URI);
        console.log("MongoDB connected successfully");
        return connect;
    } catch (error) {
        console.log(`Error: ${error.message}`);
        process.exit(1);
    }
}

export default DatabaseConnection;