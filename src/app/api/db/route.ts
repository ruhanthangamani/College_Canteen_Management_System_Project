import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { INITIAL_MENU } from '@/lib/data';
import { DbSchema, User } from '@/types';

// Database file path
const DB_PATH = path.join(process.cwd(), 'server-db.json');

// Predefined Staff Users
const STAFF_USERS: User[] = [
    { id: 'staff1', name: 'Staff A (Counter 1)', email: 'staff1@kitchen.com', password: '123', role: 'admin', staffId: 1 },
    { id: 'staff2', name: 'Staff B (Counter 2)', email: 'staff2@kitchen.com', password: '123', role: 'admin', staffId: 2 },
    { id: 'staff3', name: 'Staff C (Counter 3)', email: 'staff3@kitchen.com', password: '123', role: 'admin', staffId: 3 },
];

function initDB() {
    if (!fs.existsSync(DB_PATH)) {
        const initialData: DbSchema = {
            orders: [],
            menu: INITIAL_MENU,
            users: [...STAFF_USERS],
            orderCount: 0
        };
        fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2));
    } else {
        // Ensure staff exists if DB exists but empty/old
        try {
            const data = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
            if (!data.users || !data.users.find((u: User) => u.email === 'staff1@kitchen.com')) {
                data.users = [...(data.users || []), ...STAFF_USERS];
                fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
            }
        } catch (e) { }
    }
}

function getData(): DbSchema {
    initDB();
    try {
        const data = fs.readFileSync(DB_PATH, 'utf8');
        return JSON.parse(data);
    } catch (e) {
        return { orders: [], menu: INITIAL_MENU, users: [...STAFF_USERS], orderCount: 0 };
    }
}

function saveData(data: DbSchema) {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export async function GET() {
    const data = getData();
    return NextResponse.json(data);
}

export async function POST(request: Request) {
    const body = await request.json();
    const currentData = getData();

    // Merge logic
    const newData = { ...currentData };

    if (body.orders) newData.orders = body.orders;
    if (body.menu) newData.menu = body.menu;
    if (body.users) newData.users = body.users;
    if (typeof body.orderCount === 'number') newData.orderCount = body.orderCount;

    // Special case for single new order appending (to handle race conditions better would require more complex DB, but this works for file)
    // Actually, store provider sends specific updates. Let's trust the body.

    saveData(newData);
    return NextResponse.json(newData);
}
