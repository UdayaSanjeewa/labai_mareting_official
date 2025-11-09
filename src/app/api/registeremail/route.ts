import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { customername, email, message } = body;

    if (!customername || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields.' },
        { status: 400 }
      );
    }

    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <body>
          <h2>New Registration</h2>
          <p><strong>Name:</strong> ${customername}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Details:</strong><br/>${message}</p>
        </body>
      </html>
    `;

    const data = await resend.emails.send({
      from: process.env.FROM_EMAIL as string,
      to: process.env.TO_EMAIL as string,
      subject: `New Registration from ${customername}`,
      html: emailHtml,
    });

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error) {
    console.error('Email send error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
