const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// load env vars
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Serve static photos folder
app.use('/photos', express.static(path.join(__dirname, 'photos')));

// connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error', err));

// root route
app.get('/', (req, res) => {
  res.json({ message: 'Server is running on port 3101', status: 'OK' });
});

// routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/matches', require('./routes/matches'));
app.use('/api/payments', require('./routes/payments'));
app.use('/api/admin', require('./routes/admin'));

// allow configuration via environment variable (use .env or command line)
// default to 3101 to avoid conflicts with common port numbers
const PORT = process.env.PORT || 3101;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
