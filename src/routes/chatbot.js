const express = require('express');
const router = express.Router();
const ChatbotController = require('../controllers/chatbotController');
const openaiService = require('../services/openaiService');
const geminiService = require('../services/geminiService');

const chatbotController = new ChatbotController(openaiService, geminiService);

router.post('/message', chatbotController.handleUserMessage.bind(chatbotController));

module.exports = router;