import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { User } from "../models/User.js";

interface TokenPayload extends JwtPayload {
    id: string;
}

export interface AuthRequest extends Request{
    user?: any;
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
    if(!req.headers.authorization?.startsWith("Bearer")){
        res.status(401).json({ message: "Not authorized, no token" });
        return;
    }

    try {
        const token = req.headers.authorization.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as TokenPayload;
        const user = await User.findById(decoded.id).select("-password");

        if(!user){
            res.status(401).json({ message: "Not authorized, user not found" });
            return;
        }

        req.user = user;
        next();
    } catch (error) {
        const message = error instanceof Error ? error.message : "Not authorized, token failed";
        res.status(401).json({ message });
    }
}
