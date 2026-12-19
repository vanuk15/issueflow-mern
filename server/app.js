import express from 'express';
import cors from 'cors';
import issuesRouter from './routes/issues.js';
import { errorHandler } from './middleware/errors.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '20kb' }));
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/issues', issuesRouter);
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use(errorHandler);
export default app;
