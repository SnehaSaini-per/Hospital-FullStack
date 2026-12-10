const Groq = require('groq-sdk');
const { buildDrSnehaSystemPrompt } = require('../prompts/drSnehaPrompt');

const FALLBACK_MODELS = [
    'llama-3.3-70b-versatile',
    'llama-3.1-8b-instant',
    'openai/gpt-oss-20b'
];
const MAX_HISTORY_MESSAGES = 12;
const MAX_MESSAGE_CHARS = 1000;

function sanitizeHistory(history) {
    if (!Array.isArray(history)) {
        return [];
    }

    return history
        .filter(
            (item) =>
                item &&
                (item.role === 'user' || item.role === 'assistant') &&
                typeof item.content === 'string' &&
                item.content.trim().length > 0
        )
        .slice(-MAX_HISTORY_MESSAGES)
        .map((item) => ({
            role: item.role,
            content: item.content.trim().slice(0, MAX_MESSAGE_CHARS)
        }));
}

function getCandidateModels() {
    const configured = process.env.GROQ_MODEL && process.env.GROQ_MODEL.trim();
    const list = configured ? [configured, ...FALLBACK_MODELS] : [...FALLBACK_MODELS];
    return [...new Set(list)];
}

function isModelUnavailableError(error) {
    const status = error && (error.status || error.statusCode);
    const code = error && error.error && error.error.code;
    const msg = String((error && error.message) || '').toLowerCase();
    return (
        status === 404 ||
        code === 'model_not_found' ||
        msg.includes('decommissioned') ||
        msg.includes('model_not_found') ||
        msg.includes('does not exist')
    );
}

async function generateDrSnehaReply({ message, history = [], context = {} }) {
    const apiKey = process.env.GROQ_API_KEY && process.env.GROQ_API_KEY.trim();

    if (!apiKey || apiKey === 'your_groq_api_key_here') {
        const error = new Error('Dr. Sneha is waiting for a Groq API key in backend/.env (GROQ_API_KEY).');
        error.statusCode = 503;
        error.code = 'GROQ_KEY_MISSING';
        throw error;
    }

    const client = new Groq({ apiKey });
    const systemPrompt = buildDrSnehaSystemPrompt(context);
    const sanitizedHistory = sanitizeHistory(history);

    const messages = [
        { role: 'system', content: systemPrompt },
        ...sanitizedHistory,
        { role: 'user', content: message.trim().slice(0, MAX_MESSAGE_CHARS) }
    ];

    const models = getCandidateModels();
    let lastError = null;

    for (const model of models) {
        try {
            const completion = await client.chat.completions.create({
                model,
                messages,
                temperature: 0.4,
                max_tokens: 240,
                top_p: 0.9
            });

            const reply = completion?.choices?.[0]?.message?.content?.trim();
            if (!reply) {
                throw new Error('Empty response received from Groq.');
            }

            return {
                reply,
                model: completion.model || model,
                assistant: 'Dr. Sneha'
            };
        } catch (err) {
            lastError = err;
            if (isModelUnavailableError(err)) {
                continue;
            }
            throw err;
        }
    }

    throw lastError || new Error('Unable to generate a response right now.');
}

module.exports = {
    generateDrSnehaReply
};
