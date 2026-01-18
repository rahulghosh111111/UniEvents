import mongoose, { Schema, model, models } from 'mongoose';

const EventSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  location: { type: String, required: true },
  totalSeats: { type: Number, required: true },
  soldSeats: { type: Number, default: 0 },
}, { timestamps: true });

// Check if model exists to prevent overwrite error in dev
const Event = models.Event || model('Event', EventSchema);
export default Event;