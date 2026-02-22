import { connectDB } from "@/lib/db";
import Job from "@/models/Job";
import { NextResponse } from "next/server";

export async function GET(req, context) {
  await connectDB();

  const { id } = await context.params;

  const job = await Job.findById(id);

  return NextResponse.json(job);
}