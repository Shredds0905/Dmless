import { connectDB } from "@/lib/db";
import Job from "@/models/Job";
import { NextResponse } from "next/server";

export async function POST(req, context) {
  await connectDB();

  const { id } = await context.params;
  const body = await req.json();

  const job = await Job.findById(id);

  job.candidates.push(body);
  await job.save();

  return NextResponse.json({ success: true });
}