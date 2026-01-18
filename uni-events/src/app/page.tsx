import Link from 'next/link';
import dbConnect from '@/lib/db';
import Event from '@/models/Event';
import EventCard from '@/components/EventCard';

// 1. Fetch data on the server
async function getEvents() {
  await dbConnect();
  // We use .lean() to get plain JS objects instead of heavy Mongoose documents
  const events = await Event.find({}).sort({ date: 1 }).lean();
  
  // Serialize ObjectID and Date for Next.js to be happy
  return JSON.parse(JSON.stringify(events));
}

export default async function Home() {
  const events = await getEvents();

  return (
    <main className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold text-indigo-900">UniEvents</h1>
            <p className="text-gray-500 mt-2">Book tickets for upcoming college events.</p>
          </div>
          <Link href="/admin">
            <button className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors">
              Admin Dashboard →
            </button>
          </Link>
        </div>

        {/* Event Grid */}
        {events.length === 0 ? (
          <div className="text-center py-20">
             <h2 className="text-2xl font-semibold text-gray-400">No events found.</h2>
             <p className="text-gray-500">Run the seed script or create an event manually.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event: any) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}