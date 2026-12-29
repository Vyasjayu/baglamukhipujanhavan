
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createHmac } from "crypto";

const SESSION_DURATION = 8 * 60 * 60;
const COOKIE_NAME = "admin_session";

function createSessionToken(email: string): string {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("Invalid admin session secret.");
  }

  const payload = Buffer.from(
    JSON.stringify({
      email,
      expiresAt: Date.now() + SESSION_DURATION * 1000,
    })
  ).toString("base64url");

  const signature = createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");

  return `${payload}.${signature}`;
}

export async function POST(request: NextRequest) {
  try {
    let body: unknown;

    // Safely parse request
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request data.",
        },
        { status: 400 }
      );
    }

    if (
      !body ||
      typeof body !== "object" ||
      !("email" in body) ||
      !("password" in body)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Email and password are required.",
        },
        { status: 400 }
      );
    }

    const { email, password } = body as {
      email: unknown;
      password: unknown;
    };

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Email and password are required.",
        },
        { status: 400 }
      );
    }

    // Read environment variables
    const adminEmail = process.env.ADMIN_EMAIL;
    const passwordHash = process.env.ADMIN_PASSWORD_HASH;
    const sessionSecret = process.env.ADMIN_SESSION_SECRET;

    if (!adminEmail || !passwordHash || !sessionSecret) {
      console.error("Admin environment variables are missing.");

      return NextResponse.json(
        {
          success: false,
          message: "Authentication service is not configured.",
        },
        { status: 500 }
      );
    }

    if (sessionSecret.length < 32) {
      console.error("Admin session secret is too short.");

      return NextResponse.json(
        {
          success: false,
          message: "Authentication configuration error.",
        },
        { status: 500 }
      );
    }

    // Normalize email
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedAdminEmail = adminEmail.trim().toLowerCase();

    // Validate email
    if (normalizedEmail !== normalizedAdminEmail) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password.",
        },
        { status: 401 }
      );
    }

    // Validate bcrypt hash format
    if (!/^\$2[aby]\$\d{2}\$/.test(passwordHash)) {
      console.error("Invalid bcrypt password hash.");

      return NextResponse.json(
        {
          success: false,
          message: "Authentication configuration error.",
        },
        { status: 500 }
      );
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(
      password,
      passwordHash
    );

    if (!isPasswordValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password.",
        },
        { status: 401 }
      );
    }

    // Generate signed session
    const token = createSessionToken(normalizedEmail);

    const response = NextResponse.json(
      {
        success: true,
        message: "Admin login successful.",
      },
      { status: 200 }
    );

    // Set secure HTTP-only cookie
    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: SESSION_DURATION,
    });

    return response;
  } catch (error) {
    console.error("Admin login API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}
