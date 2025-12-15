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
exports.Contentmodel = exports.Linkmodel = exports.Authmodel = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const mongoose_1 = __importStar(require("mongoose"));
const url = process.env.MONGO_URL;
//add new content
// {
//     "type" : 'document' | 'tweet' | 'youtube' | 'link',
//     'link' : 'url',
//     'title' : 'title of doc',
//     'tags' : ['productivity' ,'politic', ...]
// }
// --> when we try to fetch content of any user
// {
//     'content' : [
//         {
//             id : 1,
//             type : doc | vid | pageYOffset,
//             link : url,
//             title : 'jhf',
//             tags : [jkbdehe]
//         }
//     ]
// }
// -->for deleting any content
// we will send only content id
//
const ContentTypes = ['images', 'video', 'article', 'audio'];
async function connectdatabase() {
    try {
        await mongoose_1.default.connect(url);
        console.log("MONGO_URL:", process.env.MONGO_URL);
        console.log("Database is connected");
    }
    catch (err) {
        console.log("Error in connecting to database");
    }
}
connectdatabase();
const UserSchema = new mongoose_1.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});
const LinkSchema = new mongoose_1.Schema({
    hash: { type: String, required: true },
    userId: { type: mongoose_1.Schema.Types.ObjectId, required: true, ref: 'users' }
});
const TagSchema = new mongoose_1.Schema({
    title: { type: String, required: true, unique: true }
});
const ContentSchema = new mongoose_1.Schema({
    link: { type: String, required: true },
    type: { type: String, enum: ContentTypes, required: true },
    title: { type: String },
    tags: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'tags' }],
    userId: { type: mongoose_1.Schema.Types.ObjectId, required: true, ref: 'users' },
    // author : { type: Schema.Types.ObjectId, required : true, ref : 'users' }
});
const Authmodel = mongoose_1.default.model("users", UserSchema);
exports.Authmodel = Authmodel;
const Linkmodel = mongoose_1.default.model("links", LinkSchema);
exports.Linkmodel = Linkmodel;
const Contentmodel = mongoose_1.default.model("contents", ContentSchema);
exports.Contentmodel = Contentmodel;
