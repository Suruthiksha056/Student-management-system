import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import ticketRoutes from './routes/ticket.js';
import documentRequestRoutes from './routes/documentRequest.js';
import userRoutes from './routes/user.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/ticket', ticketRoutes);
app.use('/api/document-request', documentRequestRoutes);
app.use('/api/user', userRoutes);

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/supportsystem', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('Connected to MongoDB');
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch((err) => {
  console.error('MongoDB connection error:', err);
});
