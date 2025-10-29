import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();
    if (!email || !password) {
      return NextResponse.json(
        { error: " Email or password are required" },
        { status: 400 }
      );
    }
    await connectToDatabase();

    const exsitingUser = await User.findOne({ email });
    if (exsitingUser) {
      return NextResponse.json({ error: "Email is in used" }, { status: 400 });
    }
    const userMessage = await User.create({ name, email, password });
    return NextResponse.json(
      { message: " User registered successfully", data: userMessage },
      { status: 201 }
    );
  } catch (error) {
    console.log("User registered failed", error);
    return NextResponse.json(
      { error: " User registered failed " },
      { status: 400 }
    );
  }
}
