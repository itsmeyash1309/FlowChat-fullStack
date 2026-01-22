import express from 'express';
import { configDotenv } from 'dotenv';
//configure env file
configDotenv();
import cors from "cors";
import http from 'http';
import { connectToDb } from './database/db.js';
import { userRouter } from './routes/userRoutes.js';
import { msgRouter } from './routes/messageRoutes.js';

//connect to database
connectToDb();


const app = express();
const server = http.createServer(app);


//middlewares

app.use(express.json({limit:"4mb"}));
app.use(cors());

app.use("/api",userRouter);
app.use('/chat',msgRouter);

server.listen(process.env.PORT,()=>{
    console.log("server is live");
})