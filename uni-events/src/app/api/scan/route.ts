import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Ticket from '@/models/Ticket';

export async function POST(req: Request) {
  await dbConnect();
  try {
    const { ticketId } = await req.json();
    
    const ticket = await Ticket.findById(ticketId).populate('eventId');

    if (!ticket) {
      return NextResponse.json({ success: false, message: 'Invalid Ticket ID' }, { status: 404 });
    }

    if (ticket.status === 'used') {
      return NextResponse.json({ 
        success: false, 
        message: 'WARNING: Ticket already used!',
        ticketData: ticket 
      }, { status: 409 });
    }

    // Mark as used
    ticket.status = 'used';
    ticket.scannedAt = new Date();
    await ticket.save();

    return NextResponse.json({ 
      success: true, 
      message: 'Access Granted', 
      student: ticket.studentName,
      event: ticket.eventId.title
    });

  } catch (error) {
    return NextResponse.json({ success: false, message: 'Error processing scan' }, { status: 500 });
  }
}