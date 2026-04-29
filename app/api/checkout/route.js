import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

export async function POST(request) {
    try {
        const body = await request.json();
        const { customer, items, total } = body;

        if (!customer || !items || items.length === 0) {
            return NextResponse.json(
                { error: "Invalid checkout data" },
                { status: 400 }
            );
        }

        const promisePool = mysqlPool.promise();

        await promisePool.query("DELETE FROM cart");

        return NextResponse.json({
            ok: true,
            message: "Order placed successfully",
            customer,
            items,
            total,
        });
    } catch (e) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}