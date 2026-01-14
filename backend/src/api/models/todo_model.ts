import { Schema, model, Types } from "mongoose";

export interface ITodo {
  user: Types.ObjectId;
  study?: Types.ObjectId;
  title: string;
  target?: string;
  isCompleted: boolean;
  completedOn?: Date;
  createdOn: Date;
  updatedOn: Date;
}

const todoSchema = new Schema<ITodo>({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  study: { type: Schema.Types.ObjectId, ref: "Study" },

  title: { type: String, required: true },
  target: { type: String },

  isCompleted: { type: Boolean, default: false },
  completedOn: { type: Date },

  createdOn: { type: Date, required: true },
  updatedOn: { type: Date, required: true },
});

export default model<ITodo>("Todo", todoSchema);
