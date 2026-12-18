export type ContactResult = { ok: boolean; message: string; configured: boolean };

/** Optional server-side contact webhook. Messages are never stored by this site. */
export async function deliverContactMessage(input: { name: string; email: string; message: string }): Promise<ContactResult> {
  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  if (!endpoint) {
    return {
      ok: false,
      configured: false,
      message: "Message delivery is not configured yet. Your message was not sent or stored.",
    };
  }
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(process.env.CONTACT_API_KEY ? { authorization: `Bearer ${process.env.CONTACT_API_KEY}` } : {}),
      },
      body: JSON.stringify({ ...input, source: "beyond-runtime" }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      return { ok: false, configured: true, message: "The message service could not accept this. Please try again later." };
    }
    return { ok: true, configured: true, message: "Your message has been sent. Thanks for reaching out." };
  } catch {
    return { ok: false, configured: true, message: "The message service could not be reached. Please try again later." };
  }
}
