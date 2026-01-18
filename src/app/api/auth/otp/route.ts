import { NextResponse } from 'next/server';
import { sendEmailOTP } from '@/lib/email';

export async function POST(request: Request) {
    const { email } = await request.json();

    // Generate secure OTP
    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    // Attempt real send
    const { success, isMock } = await sendEmailOTP(email, otp);

    if (success) {
        // Only return debugOtp if we are mocking
        return NextResponse.json({
            success: true,
            debugOtp: isMock ? otp : undefined
        });
    } else {
        return NextResponse.json({ success: false, error: "Failed to send email" }, { status: 500 });
    }
}
