import mongoose from "mongoose";

const ApplicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },

    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },

    cvUrl: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "reviewed",
        "accepted",
        "rejected",
      ],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

export default
  mongoose.models.Application ||
  mongoose.model(
    "Application",
    ApplicationSchema
  );