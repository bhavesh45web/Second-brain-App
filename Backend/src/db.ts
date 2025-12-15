import dotenv from 'dotenv';
dotenv.config();

import mongoose, { Document, Schema, Model } from 'mongoose';
import { title } from 'process';

const url = process.env.MONGO_URL as string;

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
const ContentTypes = [ 'images', 'video', 'article', 'audio' ];

interface Authdocument extends Document {
    username : string,
    password : string
}

interface Tagdocument extends Document {
    title : string,
}

interface Contentdocument extends Document {
    link : string,
    type : 'images'| 'video'| 'article'| 'audio',
    title : string,
    tags : [ Schema.Types.ObjectId ],
    userId : Schema.Types.ObjectId,
    // author : Schema.Types.ObjectId
}



export interface Linkdocument extends Document {
    hash : string,
    userId : Schema.Types.ObjectId
}

async function connectdatabase(): Promise<void> {
    try{
        await mongoose.connect(url);
        console.log("MONGO_URL:", process.env.MONGO_URL);

        console.log("Database is connected");
    }
    catch(err){
        console.log("Error in connecting to database");
    }
}
connectdatabase();



const UserSchema = new Schema<Authdocument>({
    username : {type : String, required : true, unique : true},
    password : {type : String, required : true}
});

const LinkSchema = new Schema<Linkdocument>({
    hash : { type : String, required: true },
    userId: { type: Schema.Types.ObjectId, required : true, ref : 'users' }
});

const TagSchema = new Schema<Tagdocument>({
    title : {type : String, required: true, unique: true}
});

const ContentSchema = new Schema<Contentdocument> ({
    link : { type : String, required : true },
    type : { type : String, enum : ContentTypes, required : true },
    title : { type : String},
    tags : [{type: Schema.Types.ObjectId, ref : 'tags' }],
    userId: { type: Schema.Types.ObjectId, required : true, ref : 'users' },
    // author : { type: Schema.Types.ObjectId, required : true, ref : 'users' }
})


const Authmodel: Model<Authdocument> = mongoose.model("users", UserSchema);
const Linkmodel: Model<Linkdocument> = mongoose.model("links", LinkSchema);

const Contentmodel: Model<Contentdocument> = mongoose.model("contents", ContentSchema);


// const authmodel = new Model(UserSchema, 'users');
export  { Authmodel, Linkmodel, Contentmodel};