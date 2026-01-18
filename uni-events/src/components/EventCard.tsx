import Link from 'next/link';

// Define the shape of the Event data
interface EventProps {
  _id: string;
  title: string;
  description: string;
  date: string | Date;
  location: string;
  totalSeats: number;
  soldSeats: number;
}

const EventCard = ({ event }: { event: EventProps }) => {
  const isSoldOut = event.soldSeats >= event.totalSeats;
  const percentageFilled = Math.round((event.soldSeats / event.totalSeats) * 100);

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col">
      {/* Card Header */}
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-1">{event.title}</h3>
          {isSoldOut && (
            <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-semibold">
              SOLD OUT
            </span>
          )}
        </div>
        
        <p className="text-gray-600 mb-4 text-sm line-clamp-2">{event.description}</p>
        
        <div className="space-y-2 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <span>📅</span>
            <span>{new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>📍</span>
            <span>{event.location}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar Section */}
      <div className="px-6 pb-2">
        <div className="flex justify-between text-xs mb-1">
            <span className={isSoldOut ? "text-red-600 font-bold" : "text-gray-500"}>
                {event.soldSeats} / {event.totalSeats} seats
            </span>
            <span className="text-gray-400">{percentageFilled}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full ${isSoldOut ? 'bg-red-500' : 'bg-green-500'}`} 
            style={{ width: `${percentageFilled}%` }}
          ></div>
        </div>
      </div>

      {/* Card Footer / Action Button */}
      <div className="p-4 bg-gray-50 border-t border-gray-100 mt-4">
        <Link href={`/event/${event._id}`} className="w-full block">
          <button 
            disabled={isSoldOut}
            className={`w-full py-2.5 px-4 rounded-lg font-medium transition-colors duration-200 
              ${isSoldOut 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm'
              }`}
          >
            {isSoldOut ? 'Waitlist Closed' : 'Register Now'}
          </button>
        </Link>
      </div>
    </div>
  );
};

export default EventCard;