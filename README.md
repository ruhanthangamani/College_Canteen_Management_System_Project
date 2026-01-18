# College Canteen Ordering System 🍔

A modern, mobile-friendly web application for college canteens. detailed with real-time order management for staff and a smooth ordering experience for students.

## Features

### 🎓 For Students
- **Smart Menu**: Browse food by category (Snacks, Meals, etc.).
- **Live Info**: See real-time stock availability.
- **Pre-Order**: Schedule meal pickups (e.g., specific rules for Biryani after 12 PM).
- **Cart & Checkout**: Easy cart management and simulated payment processing.
- **Order Tracking**: Track order status from Pending → Ready.
- **Digital Receipt**: Auto-generated receipt with Token/QR code.

### 👨‍🍳 For Canteen Staff (Admin)
- **Kitchen Display System (KDS)**: Kanban-style board to view and move orders (Pending -> Preparing -> Ready -> Completed).
- **Real-Time Updates**: Orders appear instantly without page refresh (simulated via local storage sync).
- **Inventory Control**: Quickly mark items out of stock or update quantities.

## Tech Stack
- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Modern CSS Variables (Glassmorphism, Mobile-first) - No external CSS framework dependencies.
- **State Management**: React Context + LocalStorage Persistence (Simulates Backend).

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Open the App**:
    Visit `http://localhost:3000`.

## Usage Guide (Demo Mode)

Since this is a demo without a live backend:
1.  **Open two browser windows/tabs**.
2.  In **Tab 1**, login as **Canteen Staff**. Go to the Orders page.
3.  In **Tab 2**, login as **Student**.
4.  Place an order in the Student tab.
5.  Watch it appear **instantly** in the Staff tab!
6.  Move the order to "Ready" in Staff tab, see it update in Student tab.

## Deployment

To deploy to production (Vercel/Netlify):
1.  Push to GitHub.
2.  Import in Vercel.
3.  (Optional) Swap `src/lib/store.tsx` with a real Firebase/Supabase implementation for cloud persistence.
