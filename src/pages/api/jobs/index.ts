import type { NextApiRequest, NextApiResponse } from "next";
import { connectDB } from "@/lib/db";
import Job from "@/models/Job";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  await connectDB();

  const session = await getServerSession(req, res, authOptions);

  if (!session) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  // CREATE JOB
  if (req.method === "POST") {
    try {
      const job = await Job.create({
        ...req.body,
        createdBy: session.user.id,
      });

      return res.status(201).json({
        message: "Job created",
        data: job,
      });
    } catch (error) {
      return res.status(500).json({
        message: "Internal server error",
        error,
      });
    }
  }

  // GET ALL JOBS
  if (req.method === "GET") {
    try {
      const jobs = await Job.find().sort({
        createdAt: -1,
      });

      return res.status(200).json({
        data: jobs,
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