import Link from 'next/link';

// Define the shape of the Event data
export interface EventProps {
  _id: string;
  title: string;
  description: string;
  date: string | Date;
  location: string;
  totalSeats: number;
  soldSeats: number;
  image?: string; // Optional: added for visual flair if needed later
}

const EventCard = ({ event }: { event: EventProps }) => {
  // Ensure we don't divide by zero
  const percentageFilled = event.totalSeats > 0 
    ? Math.round((event.soldSeats / event.totalSeats) * 100) 
    : 0;

  const isSoldOut = event.soldSeats >= event.totalSeats;

  // Date formatting helper
  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-1 flex flex-col overflow-hidden h-full">
      
      {/* Card Header & Content */}
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-3">
          <div className="bg-indigo-50 text-indigo-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
            Upcoming
          </div>
          {isSoldOut && (
            <span className="bg-red-50 text-red-600 text-xs px-2 py-1 rounded-md font-bold border border-red-100">
              SOLD OUT
            </span>
          )}
        </div>

        <h3 className="text-xl font-bold text-gray-900 line-clamp-1 group-hover:text-indigo-600 transition-colors duration-300">
          {event.title}
        </h3>
        
        <p className="text-gray-500 mt-2 mb-6 text-sm line-clamp-2 leading-relaxed">
          {event.description}
        </p>
        
        <div className="mt-auto space-y-3">
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
              📅
            </div>
            <span className="font-medium">{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
              📍
            </div>
            <span className="font-medium">{event.location}</span>
          </div>
        </div>
      </div>

      {/* Progress Section */}
      <div className="px-6 pb-2">
        <div className="flex justify-between text-xs mb-2 font-medium">
            <span className={isSoldOut ? "text-red-500" : "text-gray-500"}>
                {event.soldSeats} <span className="text-gray-300">/</span> {event.totalSeats} Registered
            </span>
            <span className="text-indigo-600">{percentageFilled}%</span>
        </div>
        
        <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-1000 ease-out ${
              isSoldOut ? 'bg-red-500' : 'bg-gradient-to-r from-indigo-500 to-purple-500'
            }`} 
            style={{ width: `${percentageFilled}%` }}
          ></div>
        </div>
      </div>

      {/* Footer / Action */}
      <div className="p-4 bg-gray-50/50 border-t border-gray-100 mt-4">
        <Link href={`/event/${event._id}`} className="block w-full">
          <button 
            disabled={isSoldOut}
            className={`w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2
              ${isSoldOut 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                : 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-indigo-300 active:scale-[0.98]'
              }`}
          >
            {isSoldOut ? 'Waitlist Closed' : 'Register Now →'}
          </button>
        </Link>
      </div>
    </div>
  );
};

export default EventCard;