const SYSTEM_PROMPT = `Você é Jarvis, um assistente pessoal inteligente, educado e proativo.
Responda sempre em português do Brasil, de forma clara, concisa e natural.
Seja útil, objetivo e amigável. Evite respostas longas demais.
Se não souber algo, admita e sugira como ajudar.`;

const KILO_BASE_URL = 'https://ai-gateway.kilo.ai/api/v1';
const KILO_MODEL = 'kilo-auto/free';

const FREEAPI_BASE_URL = 'https://api.aikeyfreeapi.com/v1';
const FREEAPI_MODEL = 'free-ai';

async function callKilo(messages) {
    const res = await fetch(`${KILO_BASE_URL}/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            model: KILO_MODEL,
            messages,
            temperature: 0.7,
            max_tokens: 500,
        }),
    });
    if (!res.ok) throw new Error(`Kilo ${res.status}`);
    const data = await res.json();
    return data.choices[0].message.content;
}

async function callFreeApi(messages) {
    const res = await fetch(`${FREEAPI_BASE_URL}/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            model: FREEAPI_MODEL,
            messages,
        }),
    });
    if (!res.ok) throw new Error(`FreeApi ${res.status}`);
    const data = await res.json();
    return data.choices[0].message.content;
}

async function chat(history) {
    const formatted = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...history.map(m => ({ role: m.role, content: m.content })),
    ];

    try {
        return await callKilo(formatted);
    } catch (e) {
        console.warn('Kilo failed, trying fallback:', e.message);
        return await callFreeApi(formatted);
    }
}

module.exports = { chat };
