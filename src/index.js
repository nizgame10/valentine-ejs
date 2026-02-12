require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const path = require('path');
const cors = require('cors');

// Enable CORS for all routes
app.use(cors());
// Serve static frontend
app.use(express.static(path.join(__dirname, 'public')));
app.get('/:uid', async (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'valentine.html'));
});
app.use(bodyParser.json());
app.use('/user', userRoutes);

// Global error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        service: 'user-service',
        timestamp: new Date()
    });
});
// Connect to MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch(err => console.error('MongoDB connection error:', err));
