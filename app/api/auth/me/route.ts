import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";

export async function GET() {
  // 1. Get the session object from the auth helper.
  //    This automatically reads the HttpOnly cookie.
  const session = await getServerSession(authOptions);

  // 2. Check if the session is valid or if the user exists.
  if (!session || !session.user) {
    // 3. If not, return a 401 Unauthorized response.
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  // 4. If authenticated, return the user's data.
  //    You can return session.user or the whole session object.
  return NextResponse.json(session.user);
}
