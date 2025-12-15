import jwt from 'jsonwebtoken';

import { Router , Request, Response, NextFunction} from 'express';

import { Contentmodel, Linkmodel, Authmodel} from '../db';

const SECRET = process.env.SECRET as string;

const ContentRouter = Router();

function random(len : number) {
    let option = "qwertyuiasdfghjk123456789iuytr";
    let length = option.length;
    let ans = "";

    for(let i = 0; i < len ; i++) {
        ans += option[Math.floor((Math.random() * length))]
    }
    return ans;
}

async function auth(req: Request, res: Response, next : NextFunction) {
    const Authheader = req.headers.authorization;

    try{
        if(!Authheader) return res.status(400).json({
        msg : "Authorization header is not provided"
    })

    const tokenparts = Authheader.split(" ");

    if(tokenparts[0] !== "Bearer") return res.status(401).json({
        msg : "The provided token's format is invalid"
    })

    const token = tokenparts[1];

    const decoded = jwt.verify(SECRET, token);

    if( decoded ) {
    //@ts-ignore
      req.userId = decoded.id;
      next();
     }
    }

    catch(err) {
        return res.status(500).json({
            msg : "The provided token is invalid or expired"
        })
    }
}

ContentRouter.post("/addcontent", auth, async (req: Request, res: Response) => {
    // @ts-ignore
    const userId = req.userId;
    const { link, type, title } = req.body;

    const newContent = await Contentmodel.create({
        link, type,
        tags : [], 
        title,
        userId : userId
    });

    if(newContent) {
        return res.status(200).json({
            succeed : true,
            newContent
        })
    }
})

ContentRouter.get("/mycontent", auth, async (req: Request, res: Response) => {
    //@ts-ignore
    const userId = req.userId;

    const mycontents = Contentmodel.find({
        userId : userId
    }).populate('userId', 'username');

    return res.status(200).json({
        mycontents
    })

})

ContentRouter.post("/share", auth, async (req : Request, res : Response) => {

    const share = req.body.share;

    if(share) {
        await Linkmodel.create({
            //@ts-ignore
            userId : req.userId,
            hash : random(10)
        })
    }
    else {
        await Linkmodel.deleteOne({
            //@ts-ignore
            userID : req.userId
        })
    }

    res.json({
        msg : "updated sharable link"
    })
})

ContentRouter.get("/:sharelink", async (req : Request, res :  Response) => {
    const hash = req.params.sharelink;

    const link = await Linkmodel.findOne({
        hash 
    });

    if(!link) {
        return res.status(411).json({ msg : "Incorrect Input" });
    }

    const content = await Contentmodel.find({
        userId : link.userId
    })

    const user = await Authmodel.findOne({
        userId : link.userId
    });

    if(!user) {
        res.status(411).json({
            msg : "user not found"
        })
        return ;
    }

    res.json({
        username : user.username,
        content : content
        
    })

})

export { ContentRouter };


