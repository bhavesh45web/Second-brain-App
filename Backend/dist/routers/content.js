"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContentRouter = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const express_1 = require("express");
const db_1 = require("../db");
const SECRET = process.env.SECRET;
const ContentRouter = (0, express_1.Router)();
exports.ContentRouter = ContentRouter;
function random(len) {
    let option = "qwertyuiasdfghjk123456789iuytr";
    let length = option.length;
    let ans = "";
    for (let i = 0; i < len; i++) {
        ans += option[Math.floor((Math.random() * length))];
    }
    return ans;
}
async function auth(req, res, next) {
    const Authheader = req.headers.authorization;
    try {
        if (!Authheader)
            return res.status(400).json({
                msg: "Authorization header is not provided"
            });
        const tokenparts = Authheader.split(" ");
        if (tokenparts[0] !== "Bearer")
            return res.status(401).json({
                msg: "The provided token's format is invalid"
            });
        const token = tokenparts[1];
        const decoded = jsonwebtoken_1.default.verify(SECRET, token);
        if (decoded) {
            //@ts-ignore
            req.userId = decoded.id;
            next();
        }
    }
    catch (err) {
        return res.status(500).json({
            msg: "The provided token is invalid or expired"
        });
    }
}
ContentRouter.post("/addcontent", auth, async (req, res) => {
    // @ts-ignore
    const userId = req.userId;
    const { link, type, title } = req.body;
    const newContent = await db_1.Contentmodel.create({
        link, type,
        tags: [],
        title,
        userId: userId
    });
    if (newContent) {
        return res.status(200).json({
            succeed: true,
            newContent
        });
    }
});
ContentRouter.get("/mycontent", auth, async (req, res) => {
    //@ts-ignore
    const userId = req.userId;
    const mycontents = db_1.Contentmodel.find({
        userId: userId
    }).populate('userId', 'username');
    return res.status(200).json({
        mycontents
    });
});
ContentRouter.post("/share", auth, async (req, res) => {
    const share = req.body.share;
    if (share) {
        await db_1.Linkmodel.create({
            //@ts-ignore
            userId: req.userId,
            hash: random(10)
        });
    }
    else {
        await db_1.Linkmodel.deleteOne({
            //@ts-ignore
            userID: req.userId
        });
    }
    res.json({
        msg: "updated sharable link"
    });
});
ContentRouter.get("/:sharelink", async (req, res) => {
    const hash = req.params.sharelink;
    const link = await db_1.Linkmodel.findOne({
        hash
    });
    if (!link) {
        return res.status(411).json({ msg: "Incorrect Input" });
    }
    const content = await db_1.Contentmodel.find({
        userId: link.userId
    });
    const user = await db_1.Authmodel.findOne({
        userId: link.userId
    });
    if (!user) {
        res.status(411).json({
            msg: "user not found"
        });
        return;
    }
    res.json({
        username: user.username,
        content: content
    });
});
