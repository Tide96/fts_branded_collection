import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

export async function PUT(request, { params }) {
    try {
        const { id } = params;
        const { quantity } = await request.json();

        const promisePool = mysqlPool.promise();

        if (quantity <= 0) {
            await promisePool.query("DELETE FROM cart WHERE id = ?", [id]);
            return NextResponse.json({ ok: true });
        }

        await promisePool.query(
            "UPDATE cart SET quantity = ? WHERE id = ?",
            [quantity, id]
        );

        return NextResponse.json({ ok: true });
    } catch (e) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}

export async function DELETE(_request, { params }) {
    try {
        const { id } = params;
        const promisePool = mysqlPool.promise();

        await promisePool.query("DELETE FROM cart WHERE id = ?", [id]);

        return NextResponse.json({ ok: true });
    } catch (e) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}