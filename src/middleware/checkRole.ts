import { NextFunction, Request, Response } from "express";
import { JwtPayload } from "jsonwebtoken";

export const checkRole = () => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const { role } = req.user as JwtPayload;
        if (role === "admin") {
            return next();
        }
        return res.status(403).json({
            success: false,
            message: "Forbidden Access",
            role: role
        });
    };
};