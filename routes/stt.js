const express = require('express');
const router = express.Router();
const sttService = require('../services/sttService');

router.post('/', async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: 'audio file required' });
        const text = await sttService.transcribe(
            req.file.buffer,
            req.file.mimetype || 'audio/webm',
            (req.query.language || 'pt').toString().slice(0, 2),
        );
        res.json({ text });
    } catch (err) {
        console.error('stt error:', err);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
