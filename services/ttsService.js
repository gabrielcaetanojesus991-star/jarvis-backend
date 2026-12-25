const { EdgeTTS } = require('@andresaya/edge-tts');

const VOICE_MAP = {
    default: 'pt-BR-AntonioNeural',
    male: 'pt-BR-AntonioNeural',
    female: 'pt-BR-FranciscaNeural',
    thalita: 'pt-BR-ThalitaNeural',
};

async function synthesize(text, voiceId = 'default') {
    const voice = VOICE_MAP[voiceId] || VOICE_MAP.default;
    const tts = new EdgeTTS();
    await tts.synthesize(text, voice);
    return tts.toBuffer();
}

module.exports = { synthesize };
