import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import mongoose from "mongoose";
import path from "path";

import UserRoutes from "./api/routers/user_routes";
import StudyRoutes from "./api/routers/study_router";
import TodoRoutes from "./api/routers/notes_router";

mongoose
  .connect(process.env.DATABASE_URL!)
  .then(() => console.log("MongoDB Connected"))
  .catch((ex) => console.log(`MONGO_ERR: ${ex}`));

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use("/api/user", UserRoutes());
app.use("/api/study", StudyRoutes());
app.use("/api/todo", TodoRoutes());
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));


const port = process.env.PORT || 5000;
app.listen(port, () =>
  console.log(`Server started at PORT: ${port}`)
);
