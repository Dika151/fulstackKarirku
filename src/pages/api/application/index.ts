import type { NextApiRequest, NextApiResponse } from "next";

import { getServerSession } from "next-auth";

import { authOptions } from "../auth/[...nextauth]";

import { connectDB } from "@/lib/db";

import Application from "@/models/Application";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  await connectDB();

  const session = await getServerSession(req, res, authOptions);

  if (!session) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  // GET USER APPLICATIONS
  if (req.method === "GET") {
    try {
      const applications = await Application.find({
        userId: session.user.id,
      })
        .populate("jobId")
        .sort({
          createdAt: -1,
        });

      return res.status(200).json({
        data: applications,
      });
    } catch (error) {
      return res.status(500).json({
        message: "Internal server error",
      });
    }
  }

  // CREATE APPLICATION
  if (req.method === "POST") {
    try {
      const { jobId, cvUrl } = req.body;

      const application = await Application.create({
        userId: session.user.id,
        jobId,
        cvUrl,
      });

      return res.status(201).json({
        message: "Application submitted",
        data: application,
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
