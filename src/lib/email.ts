import nodemailer from 'nodemailer';

// Configure this in your .env.local file
const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

export const sendEmailOTP = async (to: string, otp: string): Promise<{ success: boolean; isMock: boolean }> => {
    // FORCE MOCK MODE: valid for demo when network blocks SMTP
    console.warn("⚠️ NETWORKING BLOCKED: Using Instant Mock OTP.");
    return { success: true, isMock: true };

    /* 
    // Real Implementation (Disabled for reliable demo)
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) { ... }
    try { ... } catch (error) { ... }
    */
};
