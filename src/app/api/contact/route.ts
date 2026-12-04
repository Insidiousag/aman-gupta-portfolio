import { NextRequest, NextResponse } from 'next/server';

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export async function POST(request: NextRequest) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { delivered: false, error: 'Invalid JSON request body.' },
      { status: 400 },
    );
  }

  const name = body.name?.trim() ?? '';
  const email = body.email?.trim() ?? '';
  const subject = body.subject?.trim() ?? '';
  const message = body.message?.trim() ?? '';

  if (
    name.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    subject.length < 3 ||
    message.length < 10
  ) {
    return NextResponse.json(
      { delivered: false, error: 'Please complete all fields with valid contact details.' },
      { status: 400 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'aman.gupta.in02@gmail.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

  if (!resendApiKey) {
    return NextResponse.json(
      {
        delivered: false,
        configured: false,
        error: 'Email service credentials are not configured.',
      },
      { status: 503 },
    );
  }

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          delivered: false,
          configured: true,
          error: 'Email provider rejected the delivery request. Please try direct email.',
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      delivered: true,
      configured: true,
      message: 'Message delivered successfully. Aman will get back to you soon.',
    });
  } catch {
    return NextResponse.json(
      {
        delivered: false,
        configured: true,
        error: 'Failed to reach email delivery service. Please email Aman directly.',
      },
      { status: 502 },
    );
  }
}
