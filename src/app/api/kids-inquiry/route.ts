import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { PutCommand, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { Resend } from "resend";
import { ADMIN_COOKIE_NAME, verifyAdminSession } from "@/lib/adminAuth";
import { dynamo, KIDS_INQUIRY_TABLE, type KidsInquiryRecord } from "@/lib/dynamo";

const interestLabels: Record<string, string> = {
  "program-updates": "Program updates",
  "open-house": "Open house",
  "trial-class": "A trial class (when available)",
};

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { parentName, email, phone, childFirstName, childAge, interests, questions, parentConfirmed } = body;

  if (
    !parentName ||
    !email ||
    !childFirstName ||
    !childAge ||
    !Array.isArray(interests) ||
    interests.length === 0 ||
    parentConfirmed !== true
  ) {
    return NextResponse.json({ error: "All required fields must be filled" }, { status: 400 });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set");
    return NextResponse.json({ error: "Server misconfiguration" }, { status: 500 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const interestLabelList = (interests as string[])
    .map((value) => interestLabels[value] ?? value)
    .join(", ");

  const { error } = await resend.emails.send({
    from: "Kaos Muay Thai <onboarding@resend.dev>",
    to: "crissmoosman1@gmail.com",
    subject: "New Kids & Teens Muay Thai Inquiry",
    html: `
      <h2>New Teen Muay Thai Inquiry</h2>
      <p><strong>Parent/Guardian:</strong> ${parentName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
      <p><strong>Child's First Name:</strong> ${childFirstName}</p>
      <p><strong>Child's Age:</strong> ${childAge}</p>
      <p><strong>Program:</strong> Teen Muay Thai</p>
      <p><strong>Interested In:</strong> ${interestLabelList}</p>
      <p><strong>Questions / Experience:</strong></p>
      <blockquote style="border-left:3px solid #dc2626;padding-left:12px;color:#555">${questions || "Not provided"}</blockquote>
      <p><strong>Submitted:</strong> ${new Date().toLocaleString("en-US", { timeZone: "America/Denver" })}</p>
    `,
  });

  if (error) {
    console.error("Resend error:", JSON.stringify(error));
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }

  // Persist to DynamoDB. Failures are logged but do not fail the user-facing
  // response — the notification email has already been sent.
  try {
    const item: KidsInquiryRecord = {
      id: randomUUID(),
      parentName,
      email,
      phone: phone ?? "",
      childFirstName,
      childAge,
      interests,
      questions: questions ?? "",
      parentConfirmed,
      submittedAt: new Date().toISOString(),
    };
    await dynamo.send(new PutCommand({ TableName: KIDS_INQUIRY_TABLE, Item: item }));
  } catch (dynamoError) {
    console.error("DynamoDB PutItem failed:", dynamoError);
  }

  return NextResponse.json({ success: true }, { status: 200 });
}

export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!verifyAdminSession(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await dynamo.send(new ScanCommand({ TableName: KIDS_INQUIRY_TABLE }));
    const items = (result.Items ?? []) as KidsInquiryRecord[];
    items.sort((a, b) => (a.submittedAt < b.submittedAt ? 1 : a.submittedAt > b.submittedAt ? -1 : 0));
    return NextResponse.json({ inquiries: items }, { status: 200 });
  } catch (dynamoError) {
    console.error("DynamoDB Scan failed:", dynamoError);
    return NextResponse.json({ error: "Failed to fetch inquiries" }, { status: 500 });
  }
}
