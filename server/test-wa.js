require('dotenv').config({ path: '.env' })
const client = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)

console.log('SID:', process.env.TWILIO_ACCOUNT_SID ? process.env.TWILIO_ACCOUNT_SID.slice(0,10)+'...' : 'MISSING')
console.log('FROM:', process.env.TWILIO_WHATSAPP_NUMBER)

client.messages.create({
  from: 'whatsapp:' + process.env.TWILIO_WHATSAPP_NUMBER,
  to: 'whatsapp:+918124610682',
  contentSid: 'HX4521ea4a4590a8bccbb19742a405a576', // WELCOME template
  contentVariables: JSON.stringify({ '1': 'Friend' }),
}).then(m => {
  console.log('SUCCESS | SID:', m.sid, '| Status:', m.status)
}).catch(e => {
  console.error('FAILED:', e.message, '| Code:', e.code, '| Status:', e.status)
})
