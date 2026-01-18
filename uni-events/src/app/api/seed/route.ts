import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Event from '@/models/Event';
import Ticket from '@/models/Ticket';

export async function GET() {
  // 1. Connect to Database
  await dbConnect();

  try {
    // 2. Clear existing data (Optional: keeps your DB clean during testing)
    await Event.deleteMany({});
    await Ticket.deleteMany({});

    // 3. Define Dummy Data
    const dummyEvents = [
      {
        title: "AI & Machine Learning Workshop",
        description: "A hands-on session with industry experts exploring the basics of Neural Networks. Laptop required.",
        date: new Date(new Date().setDate(new Date().getDate() + 7)), // 7 days from now
        location: "Computer Lab 3, Block B",
        totalSeats: 50,
        soldSeats: 12, // Partly full
      },
      {
        title: "Annual Music Fest: Rhythm 2024",
        description: "Join us for a night of music, food, and fun! Featuring local bands and a DJ night.",
        date: new Date(new Date().setDate(new Date().getDate() + 14)), // 14 days from now
        location: "College Ground",
        totalSeats: 500,
        soldSeats: 498, // Almost sold out (Test red progress bar)
      },
      {
        title: "Hackathon: CodeWarriors",
        description: "24-hour coding battle. Free pizza and energy drinks provided for all participants.",
        date: new Date(new Date().setDate(new Date().getDate() + 30)), // 30 days from now
        location: "Innovation Hub",
        totalSeats: 100,
        soldSeats: 100, // Sold out (Test 'Sold Out' button)
      },
      {
        title: "Guest Lecture: Future of Crypto",
        description: "An insightful talk by Alumni Mr. Sharma on the volatility and future of Bitcoin.",
        date: new Date(new Date().setDate(new Date().getDate() + 2)), // 2 days from now
        location: "Seminar Hall A",
        totalSeats: 150,
        soldSeats: 0, // Empty (Test empty state)
      }
    ];

    // 4. Insert Data
    await Event.insertMany(dummyEvents);

    return NextResponse.json({ 
      success: true, 
      message: "🌱 Database seeded successfully! 4 Events created." 
    });

  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      error: "Seeding failed" 
    }, { status: 500 });
  }
}