const { generateDrSnehaReply } = require('../services/groqChatService');

const sendChatMessage = async (req, res) => {
    try {
        const { message, history, context } = req.body || {};

        if (typeof message !== 'string' || !message.trim()) {
            return res.status(400).json({
                message: 'Please enter a valid message.'
            });
        }

        if (message.trim().length > 1000) {
            return res.status(400).json({
                message: 'Message is too long. Please keep it under 1000 characters.'
            });
        }

        const result = await generateDrSnehaReply({
            message,
            history,
            context
        });

        return res.status(200).json(result);
    } catch (error) {
        const status = error.statusCode || error.status || 500;

        if (error.code === 'GROQ_KEY_MISSING') {
            return res.status(503).json({
                message: error.message,
                code: error.code
            });
        }

        if (status === 401) {
            return res.status(401).json({
                message: 'Invalid Groq API key. Please check GROQ_API_KEY in backend/.env.'
            });
        }

        if (status === 429) {
            return res.status(429).json({
                message: 'Dr. Sneha is receiving many requests right now. Please try again in a moment.'
            });
        }

        return res.status(status >= 400 && status < 600 ? status : 500).json({
            message: 'Unable to reach Dr. Sneha right now. Please try again shortly.'
        });
    }
};

const getChatHealth = (req, res) => {
    const apiKey = process.env.GROQ_API_KEY && process.env.GROQ_API_KEY.trim();
    const configured = Boolean(apiKey && apiKey !== 'your_groq_api_key_here');

    return res.status(200).json({
        ok: true,
        assistant: 'Dr. Sneha',
        configured
    });
};

module.exports = {
    sendChatMessage,
    getChatHealth
};
