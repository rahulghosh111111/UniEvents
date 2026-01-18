import nodemailer from 'nodemailer';

export const sendTicketEmail = async (
  to: string,
  name: string,
  eventTitle: string,
  qrCodeDataUrl: string,
  ticketId: string
) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
      <div style="background-color: #4F46E5; padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: white; margin: 0; font-size: 24px;">UniEvents Ticket</h1>
      </div>

      <div style="padding: 30px 20px; text-align: center; background-color: #ffffff;">
        <h2 style="color: #333; margin-top: 0;">Hello ${name}!</h2>
        <p style="font-size: 16px; color: #555;">You are confirmed for:</p>
        <h3 style="color: #4F46E5; font-size: 22px; margin: 10px 0;">${eventTitle}</h3>
        
        <div style="margin: 30px 0; padding: 20px; background-color: #f8fafc; display: inline-block; border-radius: 12px; border: 2px dashed #cbd5e1;">
            <p style="margin: 0 0 10px 0; font-weight: bold; color: #475569;">SCAN AT ENTRY</p>
            
            <img src="cid:unique-qr-code" alt="Ticket QR Code" style="width: 200px; height: 200px; display: block;" />
            
            <p style="margin: 10px 0 0 0; font-family: monospace; color: #64748b; font-size: 12px;">ID: ${ticketId}</p>
        </div>
        
        <p style="color: #dc2626; font-size: 13px; margin-top: 20px;">* Please keep this QR code ready on your phone.</p>
      </div>

      <div style="background-color: #f1f5f9; padding: 15px; text-align: center; font-size: 12px; color: #64748b; border-radius: 0 0 10px 10px;">
        © 2024 UniEvents | Student Council
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"UniEvents Team" <${process.env.EMAIL_USER}>`,
    to,
    subject: `🎟️ Ticket Confirmed: ${eventTitle}`,
    html: htmlContent,
    // KEY CHANGE 2: We attach the image properly so Gmail trusts it
    attachments: [
        {
            filename: 'ticket-qr.png',
            path: qrCodeDataUrl, // Nodemailer automatically converts the Data URI
            cid: 'unique-qr-code' // Same ID as in the <img src="cid:..."> above
        }
    ]
  });
};