import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Ticket from '@/models/Ticket';
import Event from '@/models/Event';
import QRCode from 'qrcode';
import { sendTicketEmail } from '@/lib/email'; // <--- Import the helper

export async function POST(req: Request) {
  await dbConnect();
  
  try {
    const { eventId, studentName, studentEmail } = await req.json();

    // 1. Validation & Seat Check
    const event = await Event.findById(eventId);
    if (!event) {
      return NextResponse.json({ success: false, message: 'Event not found' }, { status: 404 });
    }
    if (event.soldSeats >= event.totalSeats) {
      return NextResponse.json({ success: false, message: 'Event is Sold Out' }, { status: 400 });
    }

    // 2. Create Ticket in DB
    const ticket = await Ticket.create({
      eventId,
      studentName,
      studentEmail,
    });

    // 3. Update Seat Count
    event.soldSeats += 1;
    await event.save();

    // 4. Generate QR Code
    const qrCodeData = await QRCode.toDataURL(ticket._id.toString());

    // 5. Send Email (Using the clean helper function)
    await sendTicketEmail(
      studentEmail, 
      studentName, 
      event.title, 
      qrCodeData, 
      ticket._id.toString()
    );

    return NextResponse.json({ success: true, message: 'Ticket sent to email!' });

  } catch (error) {
    console.error("Registration Error:", error);
    return NextResponse.json({ success: false, message: 'Registration failed' }, { status: 500 });
  }
}