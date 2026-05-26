import type { NextApiRequest, NextApiResponse } from "next";
import {connectDB} from "@/lib/db";
import Job from "@/models/Job";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  await connectDB();

  const { id } = req.query;

  // GET SINGLE JOB
  if (req.method === "GET") {
    try {
      const job = await Job.findById(id);

      return res.status(200).json({
        data: job,
      });
    } catch (error) {
      return res.status(500).json({
        message: "Internal server error",
      });
    }
  }

  // UPDATE JOB
  if (req.method === "PUT") {
    try {
      const updatedJob = await Job.findByIdAndUpdate(
        id,
        req.body,
        {
          new: true,
        }
      );

      return res.status(200).json({
        message: "Job updated",
        data: updatedJob,
      });
    } catch (error) {
      return res.status(500).json({
        message: "Internal server error",
      });
    }
  }

  // DELETE JOB
  if (req.method === "DELETE") {
    try {
      await Job.findByIdAndDelete(id);

      return res.status(200).json({
        message: "Job deleted",
      });
    } catch (error) {
      return res.status(500).json({
        message: "Internal server error",
      });
    }
  }

  return res.status(405).json({
    message: "Method not allowed",
  });
}