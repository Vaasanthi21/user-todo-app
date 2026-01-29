import express from 'express';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js';
import todoRoutes from './routes/todoRoutes.js';

dotenv.config();
const app = express();
app.use(express.json());

app.use('/users', userRoutes);
app.use('/todos', todoRoutes);

app.listen(3000, () => console.log('Server running on port 3000'));
