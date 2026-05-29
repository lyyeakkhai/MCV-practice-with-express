import express from 'express';
import articleRoutes from './routes/articleRoutes.js';

const app = express();

const PORT = 3000;

app.use('/', articleRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});