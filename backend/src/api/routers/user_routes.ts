import { Router } from "express";
import bcrypt from "bcryptjs";
import UserModel from "../models/user_model";
import { SuccessResponse, FailureResponse } from "../../utils/api_response.util";
import { Types } from "mongoose";

export default function UserRoutes() {
  const router = Router();

  // 🔍 GET USER
  router.get("/:id", async (req, res) => {
    try {
      if (!Types.ObjectId.isValid(req.params.id)) throw "invalid user id";

      const user = await UserModel.findById(req.params.id).select("-password");
      if (!user) throw "user not found";

      SuccessResponse(res, user);
    } catch (e) {
      FailureResponse(res, e);
    }
  });

  // 🆕 SIGNUP
  router.post("/create", async (req, res) => {
    try {
      const { fullname, email, password } = req.body;

      if (!fullname || !email || !password) throw "all fields required";

      const hash = bcrypt.hashSync(password, 10);

      const user = await UserModel.create({
        fullname,
        email,
        password: hash,
        createdOn: new Date(),
        updatedOn: new Date(),
      });

      SuccessResponse(res, user);
    } catch (e) {
      FailureResponse(res, e);
    }
  });

  // 🔐 LOGIN
  router.post("/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) throw "credentials required";

      const user = await UserModel.findOne({ email });
      if (!user) throw "invalid email or password";

      if (!bcrypt.compareSync(password, user.password))
        throw "invalid email or password";

      SuccessResponse(res, user);
    } catch (e) {
      FailureResponse(res, e);
    }
  });

  return router;
}
