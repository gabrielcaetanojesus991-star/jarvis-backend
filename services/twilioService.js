const twilio = require('twilio');

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_PHONE_NUMBER;

let client = null;
if (accountSid && authToken) {
    client = twilio(accountSid, authToken);
}

async function startCall(to, greeting) {
    if (!client) throw new Error('Twilio not configured');
    const call = await client.calls.create({
        to,
        from: fromNumber,
        twiml: `<Response><Say language="pt-BR" voice="Polly-Camila">${greeting || 'Olá, aqui é o Jarvis.'}</Say></Response>`,
    });
    return { callSid: call.sid, status: call.status };
}

module.exports = { startCall, isConfigured: () => !!client };
