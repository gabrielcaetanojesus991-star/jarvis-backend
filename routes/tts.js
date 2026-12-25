const express = require('express');
const router = express.Router();
const ttsService = require('../services/ttsService');

router.post('/', async (req, res) => {
    try {
        const { text, voiceId } = req.body;
        if (!text) return res.status(400).json({ error: 'text required' });
        const audio = await ttsService.synthesize(text, voiceId || 'default');
        res.set('Content-Type', 'audio/mpeg');
        res.send(audio);
    } catch (err) {
        console.error('tts error:', err);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
