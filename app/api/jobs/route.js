import { connectDB } from "../../../lib/db";
import Job from "../../../models/Job";
import { NextResponse } from "next/server";

export async function POST(req) {
  await connectDB();

  const data = await req.json();

  const job = await Job.create(data);

  return NextResponse.json(job);
}

export async function GET(req) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");

  const jobs = await Job.find({ userId });

  return NextResponse.json(jobs);
}