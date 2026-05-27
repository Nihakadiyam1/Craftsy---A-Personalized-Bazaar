import type { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"

export interface AuthRequest extends Request {
  userId?: string
  userType?: "customer" | "artisan" | "admin"
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(" ")[1]

    if (!token) {
      res.status(401).json({ success: false, message: "No token provided" })
      return
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret") as {
      userId: string
      userType: string
    }

    req.userId = decoded.userId
    req.userType = decoded.userType as "customer" | "artisan" | "admin"

    next()
  } catch (error) {
    res.status(401).json({ success: false, message: "Invalid token" })
  }
}

export const authorizeArtisan = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.userType !== "artisan") {
    res.status(403).json({ success: false, message: "Artisan access required" })
    return
  }
  next()
}

export const authorizeCustomer = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.userType !== "customer") {
    res.status(403).json({ success: false, message: "Customer access required" })
    return
  }
  next()
}

export const authorizeAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.userType !== "admin") {
    res.status(403).json({ success: false, message: "Admin access required" })
    return
  }
  next()
}
