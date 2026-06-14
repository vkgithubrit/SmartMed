import 'dotenv/config'; // must be first so process.env is populated
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import userRouter from './routes/user.routes.js';
import predRouter from './routes/prediction.routes.js';
import pdfRouter from './routes/pdf.routes.js'; // Import pdfRoutes

const app = express();

// Safe parse of CORS_ORIGIN env var.
// Example .env: CORS_ORIGIN=http://localhost:5173,http://127.0.0.1:5173
const rawOrigins = process.env.CORS_ORIGIN || 'http://localhost:5173';
const allowedOrigins = rawOrigins
  .split(',')
  .map(o => o.trim())
  .filter(Boolean);

// Build cors options
const corsOptions = {
  origin: function (origin, callback) {
    // allow requests like curl/postman (no origin)
    if (!origin) return callback(null, true);

    // allow everything if '*' present
    if (allowedOrigins.includes('*')) return callback(null, true);

    if (allowedOrigins.includes(origin)) return callback(null, true);

    return callback(new Error('CORS policy: This origin is not allowed: ' + origin), false);
  },
  credentials: true,
};

// Use single cors middleware
app.use(cors(corsOptions));

// Configurations for different types of data acceptance
app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: '20kb' }));
app.use(express.static('public'));
app.use(cookieParser());

// Routes declaration
app.use('/api/v1/users', userRouter);
app.use('/api/v1/predict', predRouter);
app.use('/api/pdf', pdfRouter);

export { app };
