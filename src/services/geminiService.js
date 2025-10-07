module.exports.callGemini = async (userMessage) => {
    const axios = require('axios');
    const geminiApiKey = process.env.GEMINI_API_KEY;

    if (!geminiApiKey) {
        throw new Error('GEMINI_API_KEY is missing');
    }

    const url = `https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiApiKey)}`;

    try {
        const response = await axios.post(
            url,
            {
                contents: [
                    {
                        role: 'user',
                        parts: [{ text: 'You are an AI assistant developed by Suyash Jaiswal.' }]
                    },
                    {
                        role: 'user',
                        parts: [{ text: userMessage }]
                    }
                ]
            },
            {
                headers: { 'Content-Type': 'application/json' }
            }
        );

        const candidates = response.data?.candidates || [];
        const text = candidates[0]?.content?.parts?.map(p => p?.text || '').join('') || '';
        if (!text) {
            throw new Error('Empty response from Gemini');
        }
        return text;
    } catch (error) {
        const errBody = error?.response?.data || error.message;
        console.error('Error calling Gemini API:', errBody);
        throw new Error('Gemini request failed');
    }
};