import jwt from "jsonwebtoken";
import { BLACKLIST } from "../controller/auth/index.js";

const AuthenticateMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res
      .status(401)
      .json({ message: "Unauthorized: Token not provided" });
  }

  if (BLACKLIST.has(token)) {
    return res.status(401).json({ message: "Unauthorized: Token revoked" });
  }
  try {
    const userData = jwt.verify(token, process.env.JWT_SIGNATURE);
    req.user = userData;
  } catch (error) {
    return res
      .status(401)
      .json({ message: "Invalid token - please login again" });
  }
  next();
};

export default AuthenticateMiddleware;
