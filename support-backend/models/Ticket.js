import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
  issueType: { type: String, required: true },
  description: { type: String, required: true },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], required: true },
  status: { type: String, enum: ['Pending', 'In Progress', 'Resolved'], default: 'Pending' },
  studentRoll: { type: String, required: true },
  createdDate: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.model('Ticket', ticketSchema);
