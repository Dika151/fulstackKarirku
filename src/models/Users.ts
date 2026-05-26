import mongoose, { Schema, model, models } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "hrd"], default: "user" },
    photo: { type: String },
    phone: { type: String },
    address: { type: String },
  },
  { timestamps: true }
);

const User = models.User || model("User", UserSchema);

export default User;