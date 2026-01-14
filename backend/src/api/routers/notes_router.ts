import { Router } from "express";
import TodoModel from "../models/todo_model";
import { SuccessResponse, FailureResponse } from "../../utils/api_response.util";

export default function TodoRoutes() {
  const router = Router();

  // ➕ Create Todo
  router.post("/create", async (req, res) => {
    try {
      const { user, study, title, target } = req.body;
      if (!user || !title) throw "Missing fields";

      const todo = await TodoModel.create({
        user,
        study,
        title,
        target,
        createdOn: new Date(),
        updatedOn: new Date(),
      });

      SuccessResponse(res, todo);
    } catch (e) {
      FailureResponse(res, e);
    }
  });

  // 📥 Get user's todos
  router.get("/user/:userId", async (req, res) => {
    try {
      const todos = await TodoModel.find({
        user: req.params.userId,
      }).sort({ createdOn: -1 });

      SuccessResponse(res, todos);
    } catch (e) {
      FailureResponse(res, e);
    }
  });

  // ✅ Toggle complete
  router.put("/toggle/:id", async (req, res) => {
    try {
      const todo = await TodoModel.findById(req.params.id);
      if (!todo) throw "Todo not found";

      todo.isCompleted = !todo.isCompleted;
      todo.completedOn = todo.isCompleted ? new Date() : undefined;
      todo.updatedOn = new Date();

      await todo.save();
      SuccessResponse(res, todo);
    } catch (e) {
      FailureResponse(res, e);
    }
  });

  // ❌ Delete
  router.delete("/:id", async (req, res) => {
  try {
    const todo = await TodoModel.findByIdAndDelete(req.params.id);
    if (!todo) throw "todo not found";

    SuccessResponse(res, todo);
  } catch (e) {
    FailureResponse(res, e);
  }
});


  return router;
}
