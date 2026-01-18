import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';

export async function POST(request: Request) {
    const { amount } = await request.json();

    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
        // Mock Response if keys are missing
        return NextResponse.json({
            success: true,
            isMock: true,
            id: 'order_mock_' + Math.random().toString(36).substr(2, 9),
            amount: amount * 100,
            currency: "INR"
        });
    }

    try {
        const instance = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET,
        });

        const options = {
            amount: amount * 100, // amount in paisa
            currency: "INR",
            receipt: "receipt_" + Math.random().toString(36).substr(2, 9),
        };

        const order = await instance.orders.create(options);
        return NextResponse.json({ ...order, isMock: false });
    } catch (error) {
        return NextResponse.json({ error: 'Razorpay Error' }, { status: 500 });
    }
}
