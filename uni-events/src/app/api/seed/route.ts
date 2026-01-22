import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Event from '@/models/Event';
import Ticket from '@/models/Ticket';

export async function GET() {
  // 1. Connect to Database
  await dbConnect();

  try {
    // 2. Clear existing data to prevent duplicates
    await Event.deleteMany({});
    await Ticket.deleteMany({});

    // Helper to get a date X days from now
    const getFutureDate = (days: number) => {
      const date = new Date();
      date.setDate(date.getDate() + days);
      return date;
    };

    // 3. Define 12 Dummy Events (Synced with Frontend Design)
    const dummyEvents = [
      {
        title: "Freshers' Orientation 2024",
        description: "The official welcome ceremony for the new batch. Meet your professors and peers.",
        date: getFutureDate(2), // 2 days from now
        location: "Main Auditorium",
        totalSeats: 500,
        soldSeats: 0,
      },
      {
        title: "Hackathon Kickoff: CodeWar",
        description: "A 24-hour coding marathon. Build solutions for real-world problems.",
        date: getFutureDate(5),
        location: "Innovation Hub",
        totalSeats: 150,
        soldSeats: 0,
      },
      {
        title: "AI & Machine Learning Workshop",
        description: "Hands-on session with industry experts on Neural Networks and LLMs.",
        date: getFutureDate(8),
        location: "Computer Lab A",
        totalSeats: 60,
        soldSeats: 0,
      },
      {
        title: "Campus Jazz Night",
        description: "Relax after classes with smooth jazz performed by the music club.",
        date: getFutureDate(12),
        location: "Student Center Amphitheater",
        totalSeats: 200,
        soldSeats: 0,
      },
      {
        title: "Annual Career Fair",
        description: "Connect with top recruiters from Google, Microsoft, and Amazon.",
        date: getFutureDate(15),
        location: "Convention Hall",
        totalSeats: 1000,
        soldSeats: 0,
      },
      {
        title: "React.js Deep Dive Seminar",
        description: "Advanced patterns in React: Hooks, Context, and Performance optimization.",
        date: getFutureDate(18),
        location: "Lecture Hall 3",
        totalSeats: 80,
        soldSeats: 0,
      },
      {
        title: "University Blockchain Summit",
        description: "Exploring the future of Web3 and decentralized finance.",
        date: getFutureDate(22),
        location: "Business School Lobby",
        totalSeats: 120,
        soldSeats: 0,
      },
      {
        title: "UI/UX Design Sprint",
        description: "Learn Figma and prototyping in this intensive 4-hour workshop.",
        date: getFutureDate(25),
        location: "Design Studio",
        totalSeats: 40,
        soldSeats: 0,
      },
      {
        title: "Alumni Networking Dinner",
        description: "An evening of networking with successful alumni from various industries.",
        date: getFutureDate(30),
        location: "Grand Banquet Hall",
        totalSeats: 300,
        soldSeats: 0,
      },
      {
        title: "Inter-College Gaming Tournament",
        description: "Valorant and FIFA championship. Huge prizes for the winning teams.",
        date: getFutureDate(35),
        location: "Recreation Center",
        totalSeats: 64,
        soldSeats: 0,
      },
      {
        title: "Charity Marathon Run",
        description: "5K run to support local education charities. T-shirts provided.",
        date: getFutureDate(40),
        location: "University Track Field",
        totalSeats: 500,
        soldSeats: 0,
      },
      {
        title: "Science & Tech Expo",
        description: "Showcase of final year projects and innovative research papers.",
        date: getFutureDate(45),
        location: "Exhibition Grounds",
        totalSeats: 2000,
        soldSeats: 0,
      }
    ];

    // 4. Insert Data
    await Event.insertMany(dummyEvents);

    return NextResponse.json({ 
      success: true, 
      message: "🌱 Database seeded successfully! 12 Events created with 0 sales." 
    });

  } catch (error) {
    console.error("Seeding Error:", error);
    return NextResponse.json({ 
      success: false, 
      error: "Seeding failed" 
    }, { status: 500 });
  }
}