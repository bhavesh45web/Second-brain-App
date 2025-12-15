import dotenv from 'dotenv';
dotenv.config();

import express, { Router, Request, Response } from 'express';
import jwt from "jsonwebtoken";
import bcrypt from 'bcrypt';

const AuthRouter = Router();

const SECRET = process.env.SECRET as string;

interface Authdata {
    username : string,
    password : string
}

import { Authmodel } from '../db';

AuthRouter.use(express.json())

AuthRouter.post('/signup', async (req: Request, res: Response): Promise<Response> => {
    //use zod
    
    const { username, password } : Authdata = req.body;

    try {
        const ifexist = await Authmodel.findOne({ username });

    if(ifexist) {
        return res.status(403).json({
            succeed : false,
            msg : "User already exists"
        });
    }

    const hashedpassword = await bcrypt.hash(password,8);

    const newuser = await Authmodel.create({
        username : username,
        password : hashedpassword
    });

    const jwt_token = jwt.sign({id : newuser._id}, SECRET,);

    return res.status(200).json({
        succeed : true,
        token : jwt_token
    });
    }
    catch(err) {
        return res.status(500).json({
            msg : "Server error"
        });
    }
});


AuthRouter.post('/login',async (req : Request, res: Response): Promise<Response> => {

    const { username, password } : Authdata = req.body;

    try{
        const ifexist = await Authmodel.findOne({username});

        if(!ifexist) return res.status(403).json({
            succeed : false,
            msg : "Incorrect credentials"
        });

        const checkpassword = await bcrypt.compare(password, ifexist.password);

        if(!checkpassword) {
            return res.status(403).json({
                succeed : false,
                msg : "Incorrect credentials"
            });
        }

        const jwt_token = jwt.sign({id : ifexist._id}, SECRET);

        return res.status(200).json({
            succeed : true,
            token : jwt_token
        })
    }

    catch(err) {
        return res.status(500).json({
            msg : "server error"
        });
    }

})

// UserRouter.post("/addcontent", async (req: Request, res: Response) => {

// })

export {
    AuthRouter
};