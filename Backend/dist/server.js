"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
const auth_1 = require("./routers/auth");
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use("/user", auth_1.AuthRouter);
app.listen(3000, () => console.log("hii we are listening from here"));
