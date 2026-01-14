import { model, Schema } from "mongoose";

export interface IUser {
  fullname: string;
  email: string;
  password: string;
  createdOn: Date;
  updatedOn: Date;
}

const userSchema = new Schema<IUser>({
  fullname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdOn: { type: Date, required: true },
  updatedOn: { type: Date, required: true },
});

export default model("User", userSchema);
