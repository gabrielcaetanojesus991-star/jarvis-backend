const express = require('express');
const router = express.Router();
const twilioService = require('../services/twilioService');

router.post('/', async (req, res) => {
    try {
        const { to, greeting } = req.body;
        if (!to) return res.status(400).json({ error: 'to (phone number) required' });
        const result = await twilioService.startCall(to, greeting);
        res.json(result);
    } catch (err) {
        console.error('call error:', err);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
