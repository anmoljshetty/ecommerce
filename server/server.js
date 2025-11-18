// server.js

import dotenv from 'dotenv';
// Configure dotenv immediately at the top
dotenv.config(); 

import express from 'express';
import connectDB from './config/db.js';       // Import DB connection
import productRoutes from './routes/productRoutes.js';

const app = express();
const PORT = process.env.PORT || 7000;

// Define your routes here:
// All routes defined in productRoutes.js will start with /api/products
app.use('/api/products', productRoutes); 

app.get('/', (req, res) => {
    res.send(`Server running on ${PORT}`);
});

// Connect to DB, then start the server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server listening successfully on port ${PORT}`);
    });
});


