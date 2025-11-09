// import { NextResponse } from "next/server";
// import { Resend } from "resend";

// const resend = new Resend(process.env.RESEND_API_KEY);

// export async function POST(request: Request) {
//   try {
//     // console.log("FROM_EMAIL:", process.env.FROM_EMAIL);
//     // console.log("TO_EMAIL:", process.env.TO_EMAIL);

//     const body = await request.json();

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

import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      address,
      mobile,
      packPrice,
      whatsapp,
      quantity,
      product,
    } = body;

    const message = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Order</title>
      </head>
      <body style="font-family: sans-serif; color: #333;">
        <h2>🛍️ New Product Order Received</h2>
        <h3>📦 Product Details</h3>
        <ul>
          <li><strong>Name:</strong> ${product.name}</li>
          <li><strong>Category:</strong> ${product.category}</li>
          <li><strong>Price:</strong> Rs.${packPrice}</li>
          <li><strong>Seller:</strong> ${product.seller}</li>
          <li><strong>Description:</strong> ${product.description}</li>
        </ul>
        <br />
        <h3>🧾 Order Information</h3>
        <ul>
          <li><strong>Customer Name:</strong> ${name}</li>
          <li><strong>Address:</strong> ${address}</li>
          <li><strong>Mobile:</strong> ${mobile}</li>
          <li><strong>WhatsApp:</strong> ${whatsapp}</li>
          <li><strong>Quantity:</strong> ${quantity}</li>
        </ul>
        <br />
        ${
          product.images?.[0]?.url
            ? `<p><strong>Product Image:</strong></p><img src="${product.images[0].url}" alt="Product Image" width="200" />`
            : ""
        }
      </body>
      </html>
    `;

    const response = await resend.emails.send({
      from: process.env.FROM_EMAIL as string,
      to: process.env.TO_EMAIL as string,
      subject: `🛒 Order: ${product.name} x ${quantity}`,
      html: message,
    });

    return NextResponse.json({ success: true, response });
  } catch (error) {
    console.error("Email sending failed:", error);
    return NextResponse.json({ success: false, error });
  }
}
