import { Router } from "express";
import { Types } from "mongoose";
import StudyModel from "../models/study_model";
import { SuccessResponse, FailureResponse } from "../../utils/api_response.util";

export default function StudyRoutes() {
  const router = Router();

  // ✅ Get all studies of user
  router.get("/user/:userId", async (req, res) => {
    try {
      if (!Types.ObjectId.isValid(req.params.userId))
        throw "invalid user id";

      const studies = await StudyModel.find({
        user: req.params.userId,
      }).sort({ studyDate: -1 });

      SuccessResponse(res, studies);
    } catch (e) {
      FailureResponse(res, e);
    }
  });

  // ✅ Create study for a day
  router.post("/create", async (req, res) => {
    try {
      const { user, studyDate } = req.body;
      if (!user || !studyDate) throw "required fields missing";

      const exists = await StudyModel.findOne({ user, studyDate });
      if (exists) return SuccessResponse(res, exists);

      const study = await StudyModel.create({
        user,
        studyDate,
        focusSessions: 0,
        totalSeconds: 0,
        createdOn: new Date(),
        updatedOn: new Date(),
      });

      SuccessResponse(res, study);
    } catch (e) {
      FailureResponse(res, e);
    }
  });

  // ✅ UPDATE STUDY (TIMER + GOAL)
  router.put("/update/:id", async (req, res) => {
    try {
      if (!Types.ObjectId.isValid(req.params.id))
        throw "invalid study id";

      const { seconds, addSession, goal } = req.body;

      const study = await StudyModel.findById(req.params.id);
      if (!study) throw "study not found";

      // ⏱ Timer update
      if (typeof seconds === "number") {
        study.totalSeconds += seconds;
      }

      if (addSession === true) {
        study.focusSessions += 1;
      }

      // 🎯 Goal update (THIS FIXES YOUR ISSUE)
      if (typeof goal === "string") {
        study.goal = goal;
      }

      study.updatedOn = new Date();
      await study.save();

      SuccessResponse(res, study);
    } catch (e) {
      FailureResponse(res, e);
    }
  });

  return router;
}
