async function transcribe(buffer, mimeType = 'audio/webm', language = 'pt') {
    throw new Error('STT is handled on-device. Backend STT not configured.');
}

module.exports = { transcribe };
