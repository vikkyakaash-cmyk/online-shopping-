const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const offerRoutes = require('./routes/offerRoutes');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Built-in middleware for parsing JSON

// Routes
app.use('/api/offers', offerRoutes);

// Add a simple health check route
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'API is running' });
});

// MongoDB Connection
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/freshtoday';

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB database (freshtoday)');
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('MongoDB connection error:', error.message);
        process.exit(1);
    });
