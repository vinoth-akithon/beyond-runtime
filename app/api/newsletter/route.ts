import { NextResponse } from "next/server";
import { deliverNewsletterSignup, isValidEmail } from "@/lib/newsletter";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Please send a valid email address." }, { status: 400 });
  }
  const email = typeof body === "object" && body !== null && "email" in body && typeof body.email === "string"
    ? body.email.trim().toLowerCase()
    : "";
  if (email.length > 254 || !isValidEmail(email)) {
    return NextResponse.json({ message: "Enter a valid email address and try again." }, { status: 400 });
  }

  const result = await deliverNewsletterSignup(email);
  return NextResponse.json({ message: result.message }, { status: result.ok ? 200 : result.configured ? 502 : 503 });
}
