import { connectDB } from "../../../lib/db";
import User from "../../../models/User";
import { NextResponse } from "next/server";

export async function POST(req) {
  await connectDB();

  const data = await req.json();

  const exists = await User.findOne({ email: data.email });

  if (exists) {
    return NextResponse.json({ error: "User exists" }, { status: 400 });
  }

  const user = await User.create(data);

  return NextResponse.json(user);
}