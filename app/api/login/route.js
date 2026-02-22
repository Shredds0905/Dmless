import { connectDB } from "../../../lib/db";
import User from "../../../models/User";
import { NextResponse } from "next/server";

export async function POST(req) {
  await connectDB();

  const { email, password } = await req.json();

  const user = await User.findOne({ email });

  if (!user)
    return NextResponse.json(
      { error: "User not found" },
      { status: 400 }
    );

  if (user.password !== password)
    return NextResponse.json(
      { error: "Wrong password" },
      { status: 400 }
    );

  return NextResponse.json(user);
}