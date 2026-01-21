import mongoose, { mongo } from "mongoose";

export const connectToDb = async ()=>{

    try {

        mongoose.connection.on('connected', ()=>console.log("mongodb database connected"));
        await mongoose.connect(`mongodb+srv://yashmahajan1313_db_user:${process.env.DB_PASSWORD}@main-db.3qth0vm.mongodb.net/`);
    } catch (error) {
        console.log("error connecting to database", error)
    }

}