# Real-time Integration Guide

To enable **actual** emails and payments, you must configure the following environment variables.

1.  Create a file named `.env.local` in the root of your project.
2.  Add the following keys:

```bash
# --- Email OTP (Gmail) ---
# 1. Go to Google Account > Security > 2-Step Verification > App Passwords
# 2. Create one named "CampusBites"
# 3. Paste the 16-character code below (no spaces)
EMAIL_USER=your_college_email@amrita.edu
EMAIL_PASS=xxxx xxxx xxxx xxxx

# --- Payments (Razorpay) ---
# 1. Sign up at dashboard.razorpay.com
# 2. Go to Settings > API Keys > Generate Key
RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=...
```

**Note**:
-   The application automatically detects if these keys are missing.
-   If missing, it falls back to **Demo Mode** (Alerts OTP, Mock Payment).
-   Once added, restart the server (`npm run dev`) to switch to **Real Mode**.
