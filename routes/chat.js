const express = require('express');
const router = express.Router();
const openaiService = require('../services/openaiService');

router.post('/', async (req, res) => {
    try {
        const { messages } = req.body;
        if (!Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({ error: 'messages array required' });
        }
        const reply = await openaiService.chat(messages);
        res.json({ reply });
    } catch (err) {
        console.error('chat error:', err);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
