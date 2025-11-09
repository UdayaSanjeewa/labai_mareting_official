import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customer, cartItems, totalPrice } = body;

    const customerInfo = `
      <h3>🧾 Customer Details</h3>
      <ul>
        <li><strong>Name:</strong> ${customer.name}</li>
        <li><strong>Address:</strong> ${customer.address}</li>
        <li><strong>Mobile:</strong> ${customer.mobile}</li>
        <li><strong>WhatsApp:</strong> ${customer.whatsapp || "N/A"}</li>
      </ul>
    `;

    const productDetails = cartItems
      .map(
        (item: any) => `
        <li>
          <strong>${item.name}</strong> - ${item.packSize}<br/>
          Price: Rs.${item.price} × ${item.quantity} = Rs.${item.price * item.quantity}
        </li>
      `
      )
      .join("");

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>🛍️ New Cart Order</title>
      </head>
      <body style="font-family: sans-serif; color: #333;">
        <h2>🛒 New Cart Order Received</h2>
        ${customerInfo}
        <br />
        <h3>🛍️ Ordered Items</h3>
        <ul>${productDetails}</ul>
        <p><strong>Total Price:</strong> Rs. ${totalPrice}</p>
      </body>
      </html>
    `;

    const response = await resend.emails.send({
      from: process.env.FROM_EMAIL as string,
      to: process.env.TO_EMAIL as string,
      subject: `🛒 New Cart Order - ${customer.name}`,
      html,
    });

    return NextResponse.json({ success: true, response });
  } catch (error) {
    console.error("Email sending failed:", error);
    return NextResponse.json({ success: false, error });
  }
}
