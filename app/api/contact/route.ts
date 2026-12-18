import { NextResponse } from "next/server";
import { deliverContactMessage } from "@/lib/contact";
import { isValidEmail } from "@/lib/newsletter";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Please complete the form with valid details." }, { status: 400 });
  }
  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ message: "Please complete the form with valid details." }, { status: 400 });
  }
  const values = body as Record<string, unknown>;
  const name = typeof values.name === "string" ? values.name.trim() : "";
  const email = typeof values.email === "string" ? values.email.trim().toLowerCase() : "";
  const message = typeof values.message === "string" ? values.message.trim() : "";
  if (!name || name.length > 100 || !isValidEmail(email) || email.length > 254 || !message || message.length > 5000) {
    return NextResponse.json({ message: "Check your name, email, and message, then try again." }, { status: 400 });
  }

  const result = await deliverContactMessage({ name, email, message });
  return NextResponse.json({ message: result.message }, { status: result.ok ? 200 : result.configured ? 502 : 503 });
}
