class ChatbotController {
    constructor(openaiService, geminiService) {
        this.openaiService = openaiService;
        this.geminiService = geminiService;
    }

    async handleUserMessage(req, res) {
        const userMessage = req.body.message;

        try {
            const geminiResponse = await this.getResponse(userMessage, 'gemini');
            return res.json({ gemini: geminiResponse });
        } catch (e) {
            return res.status(500).json({ error: e?.message || 'Gemini request failed' });
        }
    }

    async getResponse(message, service) {
        if (service === 'gemini') {
            return await this.geminiService.callGemini(message);
        }
        throw new Error('Invalid service specified');
    }
}

module.exports = ChatbotController;