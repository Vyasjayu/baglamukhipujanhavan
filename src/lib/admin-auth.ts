
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "crypto";

const COOKIE_NAME = "admin_session";

type AdminSessionPayload = {
  email: string;
  expiresAt: number;
};

/**
 * Verify the signed admin session cookie.
 * Returns true only when the signature, email and expiry are valid.
 */
export async function verifyAdminSession(): Promise<boolean> {
  try {
    const secret = process.env.ADMIN_SESSION_SECRET;
    const adminEmail = process.env.ADMIN_EMAIL;

    if (!secret || secret.length < 32 || !adminEmail) {
      console.error("Admin authentication environment variables are missing.");
      return false;
    }

    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;

    if (!token) {
      return false;
    }

    const parts = token.split(".");

    if (parts.length !== 2) {
      return false;
    }

    const [payloadEncoded, signature] = parts;

    if (!payloadEncoded || !signature) {
      return false;
    }

    // Recreate the expected HMAC signature.
    const expectedSignature = createHmac("sha256", secret)
      .update(payloadEncoded)
      .digest("base64url");

    // Compare signatures safely.
    const receivedBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expectedSignature);

    if (
      receivedBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(receivedBuffer, expectedBuffer)
    ) {
      return false;
    }

    // Decode and validate the session payload.
    const payloadString = Buffer.from(
      payloadEncoded,
      "base64url"
    ).toString("utf8");

    const payload = JSON.parse(payloadString) as AdminSessionPayload;

    if (
      !payload.email ||
      payload.email.toLowerCase() !== adminEmail.toLowerCase()
    ) {
      return false;
    }

    if (
      typeof payload.expiresAt !== "number" ||
      payload.expiresAt <= Date.now()
    ) {
      return false;
    }

    return true;
  } catch (error) {
    console.error("Admin session verification failed:", error);
    return false;
  }
}

