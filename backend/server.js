import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import todoRoutes from './routes/todo.route.js';
import path from 'path';

const PORT = process.env.PORT || 5000;
dotenv.config();


const app = express();

// app.get('/', (req, res) => {
//   res.send('server is ready');
// });

app.use(express.json());
app.use("/api/todos", todoRoutes);

const __dirname = path.resolve();

if(process.env.NODE_ENV === 'production'){
  app.use(express.static(path.join(__dirname, 'frontend/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname,'frontend', 'dist', 'index.html'));
  });
}

app.listen(5000, () => {
  connectDB();
  console.log(`Server is running on http://localhost:5000`);
});