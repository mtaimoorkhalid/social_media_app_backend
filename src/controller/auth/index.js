import UserModel from "../../model/user/index.js";
import Jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
const BLACKLIST = new Set();
const AuthController = {
  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      const user = await UserModel.findOne({ where: { email } });
      if (!user) {
        return res.status(401).json({ message: "User Not Found" });
      }
      const result = await bcrypt.compare(password, user.password);
      if (!result) {
        return res.status(401).json({ message: "Invalid Credentials" });
      }

      const id = user.id;
      const response = Jwt.sign(
        { id, email },
        process.env.JWT_SIGNATURE,
        {
          expiresIn: "40m",
        }
      );
      res.json({ message: "Login Successful", response });
      if (response.error) {
        return res.json({ error: response.error });
      }
    } catch (error) {
      return res.status(500).json({ message: "Server Error", error });
    }
  },
  register: async (req, res) => {
    try {
      const { name, email, password } = req.body;
      const saltRounds = 10;
      const hpassword = await bcrypt.hash(password, saltRounds);
      const doUserAlreadyExist = await UserModel.findOne({ where: { email } });
      if (doUserAlreadyExist) {
        return res.json({ message: "This Email Already Exist" });
      }
      const user = await UserModel.create({ name, email, password: hpassword });
      res.json({
        message: "User Created",
        user: { id: user.id, name: user.name, email: user.email },
      });
    } catch (error) {
      return res.status(500).json({ message: "Server Error", error: error });
    }
  },

  logout: (req, res) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (token) {
      BLACKLIST.add(token);
      return res.json({ message: "Token revoked" });
    } else {
      return res.status(400).json({ message: "Token not provided" });
    }
  },
};
export default AuthController;
export { BLACKLIST };
