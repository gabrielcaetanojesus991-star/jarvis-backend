require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');

const chatRoute = require('./routes/chat');
const ttsRoute = require('./routes/tts');
const sttRoute = require('./routes/stt');
const callRoute = require('./routes/call');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 25 * 1024 * 1024 } });

app.get('/health', (req, res) => res.json({ ok: true, service: 'jarvis-backend' }));

app.use('/api/chat', chatRoute);
app.use('/api/tts', ttsRoute);
app.use('/api/stt', upload.single('audio'), sttRoute);
app.use('/api/call', callRoute);

app.listen(port, () => {
  console.log(`Jarvis backend listening on port ${port}`);
});
