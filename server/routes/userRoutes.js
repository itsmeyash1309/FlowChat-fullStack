import express from 'express';
import { checkAuth, login, signUp } from '../controller/userController.js';
import { isAuthorised } from '../middlewares/auth-middleware.js';

export const userRouter = express.Router();

userRouter.post('/signup', signUp);
userRouter.post('/signUp', signUp);
userRouter.post('/login', login);
userRouter.get('/check', isAuthorised, checkAuth);