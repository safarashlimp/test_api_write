import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export function authMiddleware(req, res, next) {
  try {
    let token = req.headers.authorization;

    if (!token) {
      return res
        .status(401)
        .json({ error: "Access denied, no token provided" });
    }

    // If token comes as "Bearer xxxxxxxxx"
    if (token.startsWith("Bearer ")) {
      token = token.split(" ")[1];
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // contains: { id, role, iat, exp }

    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}
