import express from 'express';
import { getAllMessages, getSidebarUsers, sendMessage } from '../controller/messageController.js';
import { isAuthorised } from '../middlewares/auth-middleware.js';

export const msgRouter = express.Router();

msgRouter.post("/send/:id",isAuthorised ,sendMessage);
msgRouter.get("/get/:id",isAuthorised,getAllMessages);
msgRouter.get("/getSidebarUsers", isAuthorised, getSidebarUsers);