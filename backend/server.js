require('dotenv').config();
console.log('Loaded API Key:', process.env.SERVICEM8_API_KEY);
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors'); // <-- import cors
const { initDB } = require('./db'); // import initDB

(async () => {
  await initDB(); // IMPORTANT: initialize DB before server starts
})();

const app = express();
app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(cookieParser());

// routes
app.use('/auth', require('./routes/auth'));
app.use('/bookings', require('./routes/bookings'));

app.listen(4000, () => console.log('Backend running'));
