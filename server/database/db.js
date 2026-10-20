import mongoose from "mongoose";

export const connectToDb = async () => {
    try {
        mongoose.connection.on("connected", () => console.log("mongodb database connected"));
        const uri = process.env.MONGO_URI || `mongodb+srv://yashmahajan1313_db_user:${process.env.DB_PASSWORD}@main-db.3qth0vm.mongodb.net/flowchat?retryWrites=true&w=majority`;
        await mongoose.connect(uri);
    } catch (error) {
        console.log("error connecting to database", error);
    }
};