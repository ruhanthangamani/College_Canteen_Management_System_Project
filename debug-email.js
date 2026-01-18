const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

// rudimentary env parser
const env = fs.readFileSync(path.join(__dirname, '.env.local'), 'utf8');
const config = {};
env.split('\n').forEach(line => {
    const parts = line.split('=');
    if (parts.length >= 2 && !line.startsWith('#')) {
        config[parts[0].trim()] = parts.slice(1).join('=').trim();
    }
});

console.log("Checking credentials...");
if (!config.EMAIL_USER || !config.EMAIL_PASS) {
    console.error("❌ MISSING Credentials in .env.local");
    process.exit(1);
}
console.log(`User: ${config.EMAIL_USER}`);
console.log("Pass: [HIDDEN]");

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
        user: config.EMAIL_USER,
        pass: config.EMAIL_PASS
    }
});

transporter.verify(function (error, success) {
    if (error) {
        console.error("❌ Connection Failed! details:");
        console.error(error);
    } else {
        console.log("✅ SMTP Connection Successful! Server is ready to take our messages");
    }
});
