import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  contact?: string;
  charge?: string;
  county?: string;
  notes?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const contact = (body.contact ?? "").trim();
    const charge = (body.charge ?? "Not specified").trim();
    const county = (body.county ?? "Harris County").trim();
    const notes = (body.notes ?? "").trim();

    if (!name || !contact) {
      return NextResponse.json(
        { error: "Name and contact phone or email are required." },
        { status: 400 }
      );
    }

    // Optional Resend integration: set RESEND_API_KEY and CONTACT_TO_EMAIL in .env.local
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ??
      "intake@chapmancriminaldefense.com";

    if (resendKey && toEmail) {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Aaron Chapman Law Intake <${fromEmail}>`,
          to: [toEmail],
          subject: `New Confidential Case Review — ${charge} (${county})`,
          text: [
            "New Confidential Consultation Request",
            "-------------------------------------",
            `Name: ${name}`,
            `Phone / Email: ${contact}`,
            `Charge: ${charge}`,
            `County: ${county}`,
            `Notes: ${notes || "(none provided)"}`,
            `Received: ${new Date().toISOString()}`,
          ].join("\n"),
        }),
      });

      if (!emailRes.ok) {
        console.error("Resend delivery failed:", await emailRes.text());
        return NextResponse.json(
          {
            error:
              "We could not deliver your message automatically. Please call (936) 463-8641 directly.",
          },
          { status: 502 }
        );
      }
    } else {
      // Development fallback log (replace by configuring RESEND_API_KEY in production)
      console.log("[Confidential Intake]", {
        name,
        contact,
        charge,
        county,
        notes,
        receivedAt: new Date().toISOString(),
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
