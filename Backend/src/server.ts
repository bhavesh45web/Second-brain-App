import express from 'express';

import cors from 'cors';

const app = express();

import { AuthRouter } from './routers/auth';

app.use(cors());
app.use(express.json());

app.use("/user", AuthRouter);

app.listen(3000 , () => console.log("hii we are listening from here"));