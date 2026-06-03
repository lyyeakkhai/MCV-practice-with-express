import express from 'express';
import articleRoutes from './routes/articleRoutes.js';
import { logger } from './middlewares/logger.js';

const app = express();

app.use(logger);

const PORT = 3000;

app.use('/', articleRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});