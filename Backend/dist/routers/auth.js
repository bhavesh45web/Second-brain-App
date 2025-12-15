"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthRouter = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = __importStar(require("express"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const AuthRouter = (0, express_1.Router)();
exports.AuthRouter = AuthRouter;
const SECRET = process.env.SECRET;
const db_1 = require("../db");
AuthRouter.use(express_1.default.json());
AuthRouter.post('/signup', async (req, res) => {
    //use zod
    const { username, password } = req.body;
    try {
        const ifexist = await db_1.Authmodel.findOne({ username });
        if (ifexist) {
            return res.status(403).json({
                msg: "User already exists"
            });
        }
        const hashedpassword = await bcrypt_1.default.hash(password, 8);
        const newuser = await db_1.Authmodel.create({
            username: username,
            password: hashedpassword
        });
        const jwt_token = jsonwebtoken_1.default.sign({ id: newuser._id }, SECRET);
        return res.status(200).json({
            succeed: true,
            token: jwt_token
        });
    }
    catch (err) {
        return res.status(500).json({
            msg: "Server error"
        });
    }
});
AuthRouter.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const ifexist = await db_1.Authmodel.findOne({ username });
        if (!ifexist)
            return res.status(403).json({
                msg: "Incorrect credentials"
            });
        const checkpassword = await bcrypt_1.default.compare(password, ifexist.password);
        if (!checkpassword) {
            return res.status(403).json({
                msg: "Incorrect credentials"
            });
        }
        const jwt_token = jsonwebtoken_1.default.sign({ id: ifexist._id }, SECRET);
        return res.status(200).json({
            succeed: true,
            token: jwt_token
        });
    }
    catch (err) {
        return res.status(500).json({
            msg: "server error"
        });
    }
});
