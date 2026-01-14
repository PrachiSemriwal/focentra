import { model, Schema, Types } from "mongoose";

export interface IStudy {
  _id: string;
  user: Types.ObjectId;
  studyDate: Date;
  goal: string;
  focusSessions: number;
  totalSeconds: number;
  createdOn: Date;
  updatedOn: Date;
}

const studySchema = new Schema<IStudy>({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  studyDate: { type: Date, required: true },
  goal: { type: String },
  focusSessions: { type: Number, default: 0 },
  totalSeconds: { type: Number, default: 0 },
  createdOn: { type: Date, required: true },
  updatedOn: { type: Date, required: true }
});

const StudyModel = model("Study", studySchema);
export default StudyModel;
