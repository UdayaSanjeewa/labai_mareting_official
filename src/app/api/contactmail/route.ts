// import { NextResponse } from "next/server";
// import { Resend } from "resend";

// const resend = new Resend(process.env.RESEND_API_KEY);

// export async function POST(request: Request) {
//     console.log("Working");
//   try {
//     console.log("FROM_EMAIL:", process.env.FROM_EMAIL);
//     console.log("TO_EMAIL:", process.env.TO_EMAIL);

//     const body = await request.json();
//     console.log(body);
    

//     const message = `
//       <!DOCTYPE html>
//       <html lang="en">
//       <head>
//           <meta charset="UTF-8">
//           <meta http-equiv="X-UA-Compatible" content="IE=edge">
//           <meta name="viewport" content="width=device-width, initial-scale=1.0">
//           <title>Inquiry</title>
//       </head>
//       <body>
//           <h4><b>Name        : </b>${body.customername}</h4>
//           <h4><b>E-mail      : </b>${body.email}</h4>
//           <h4><b>Phone       : </b>${body.phone}</h4>
//           <h4><b>Subject     : </b>${body.subject}</h4>
//           <h4><b>Message     : </b></h4><p>${body.message}</p>
//       </body>
//       </html>
//     `;

//     const response = await resend.emails.send({
//       from: process.env.FROM_EMAIL as string,
//       to: process.env.TO_EMAIL as string,
//       subject: "New Message",
//       html: message,
//     });

//     console.log("Email sent successfully:", response);
//     return NextResponse.json({ success: true, response });
//   } catch (error) {
//     console.error("Error sending email:", error);
//     return NextResponse.json({ success: false, error });
//   }
// }

// import { NextResponse } from 'next/server';
// import { Resend } from 'resend';

// const resend = new Resend(process.env.RESEND_API_KEY);

// export async function POST(request: Request) {
//   try {
//     const body = await request.json();

//     const emailHtml = `
//       <!DOCTYPE html>
//       <html>
//       <body>
//         <h3>New Inquiry Received</h3>
//         <p><strong>Name:</strong> ${body.customername}</p>
//         <p><strong>Email:</strong> ${body.email}</p>
//         <p><strong>Phone:</strong> ${body.phone}</p>
//         <p><strong>Subject:</strong> ${body.subject}</p>
//         <p><strong>Message:</strong><br/>${body.message}</p>
//       </body>
//       </html>
//     `;

//     const response = await resend.emails.send({
//       from: process.env.FROM_EMAIL as string,
//       to: process.env.TO_EMAIL as string,
//       subject: `New Inquiry from ${body.customername}`,
//       html: emailHtml,
//     });

//     return NextResponse.json({ success: true, data: response });
//   } catch (error) {
//     console.error('Resend error:', error);
//     return NextResponse.json({ success: false, error });
//   }
// }

import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <body>
          <h3>New Message from Contact Form</h3>
          <p><strong>Name:</strong> ${body.customername}</p>
          <p><strong>Email:</strong> ${body.email}</p>
          <p><strong>Message:</strong><br/>${body.message}</p>
        </body>
      </html>
    `;

    const data = await resend.emails.send({
      from: process.env.FROM_EMAIL as string,
      to: process.env.TO_EMAIL as string,
      subject: `Contact Form: ${body.customername}`,
      html: emailHtml,
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Email send error:', error);
    return NextResponse.json({ success: false, error });
  }
}
