require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const chatbotRoutes = require('./routes/chatbot');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use('/api/chatbot', chatbotRoutes);

// serve static frontend
app.use(express.static(path.join(__dirname, '..', 'public')));

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});