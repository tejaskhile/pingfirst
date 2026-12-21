import OpenAI from "openai";
import { NextResponse } from "next/server";
import { z } from "zod";

const requestSchema = z.object({
  founderName: z.string().trim().min(1).max(100),
  role: z.string().trim().min(1).max(100),
  startupName: z.string().trim().min(1).max(100),
  location: z.string().trim().min(1).max(100),
  founderBio: z.string().trim().min(1).max(1000),
  goal: z.enum([
    "job-opportunity",
    "networking",
    "product-feedback",
    "partnership",
  ]),
  tone: z.enum(["professional", "friendly", "casual"]),
});

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid outreach details." },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "AI service is not configured." },
        { status: 503 }
      );
    }

    const {
      founderName,
      role,
      startupName,
      location,
      founderBio,
      goal,
      tone,
    } = parsed.data;

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-6.3-astra",
      store: false,
      instructions: `
        You are Pingfirst's founder outreach writing assistant.

        Write concise, natural, personalized first-contact messages.
        Do not invent facts, achievements, relationships, or shared connections.
        Use only the supplied founder information.
        Avoid exaggerated praise and generic sales language.
        Do not claim the sender has experience or qualifications not provided.
        Return only the message draft, without a subject or explanation.
        Keep the message under 150 words.
      `,
      input: `
        Founder: ${founderName}
        Role: ${role}
        Startup: ${startupName}
        Location: ${location}
        Available founder information: ${founderBio}

        Outreach goal: ${goal}
        Desired tone: ${tone}

        Write a personalized first-contact message.
        Include a natural opening, a relevant reason for reaching out,
        and a clear, low-pressure call to action.
      `,
    });

    if (!response.output_text.trim()) {
      return NextResponse.json(
        { error: "The AI returned an empty response." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      message: response.output_text.trim(),
    });
  } catch (error) {
  console.error("Outreach generation failed:", error);

  if (
    error instanceof OpenAI.APIError &&
    error.status === 429
  ) {
    return NextResponse.json(
      {
        error:
          "AI credits are unavailable. Please check your OpenAI API billing.",
      },
      { status: 429 }
    );
  }

  return NextResponse.json(
    { error: "Unable to generate a message. Please try again." },
    { status: 500 }
  );
}
}