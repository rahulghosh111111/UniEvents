import mongoose, { Schema, model, models } from 'mongoose';

const TicketSchema = new Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  studentName: { type: String, required: true },
  studentEmail: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['valid', 'used', 'cancelled'], 
    default: 'valid' 
  },
  scannedAt: { type: Date },
}, { timestamps: true });

const Ticket = models.Ticket || model('Ticket', TicketSchema);
export default Ticket;