import { success, error } from "../utils/response.js";
import jwt from "jsonwebtoken";
import { AuthService } from "../services/auth_services.js";
import e from "express";

let authService;
export function setAuthDB(db) {
  authService = new AuthService(db);
}

export const register = async (req, res) => {
  try {
    const id = await authService.register(req.body);
    return success(res, "User registered ✅", { userId: id , });
  } catch (err) {
    return error(res, err.message || 400);
  }
};

export const login = async (req, res) => {
  try {
    const user = await authService.login(
      req.body.customer_id,
      req.body.username,
      req.body.password
    );
   const token = jwt.sign(
  { id: user.id },
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);

return res.status(200).json({
  message: "Login successful",
  token: token,
  user: user
});

  } catch (err) {
    return error(res, err.message || 400);
  }
};
