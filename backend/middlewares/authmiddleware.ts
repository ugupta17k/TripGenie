import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(403).json({
      message: "token not found",
    });
  }

  try {
    const decode = (await jwt.verify(token, "ujjwal123")) as JwtPayload;
    (req as any).userid = decode.userId;
  } catch (err) {
    return res.status(403).json({
      message: "invalid token",
    });
  }
}
