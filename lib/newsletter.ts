export type DeliveryResult = { ok: boolean; message: string; configured: boolean };

/** Server-side webhook adapter. It does not persist addresses when unconfigured. */
export async function deliverNewsletterSignup(email: string): Promise<DeliveryResult> {
  const endpoint = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!endpoint) {
    return {
      ok: false,
      configured: false,
      message: "Newsletter delivery is not configured yet. Your email was not saved.",
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(process.env.NEWSLETTER_API_KEY
          ? { authorization: `Bearer ${process.env.NEWSLETTER_API_KEY}` }
          : {}),
      },
      body: JSON.stringify({ email, source: "beyond-runtime" }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      return {
        ok: false,
        configured: true,
        message: "The signup service could not accept your request. Please try again later.",
      };
    }
    return { ok: true, configured: true, message: "You're on the list. Thanks for exploring with us." };
  } catch {
    return {
      ok: false,
      configured: true,
      message: "The signup service could not be reached. Please try again later.",
    };
  }
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}
