import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

export async function GET() {
    try {
        const promisePool = mysqlPool.promise();

        const [rows] = await promisePool.query(`
      SELECT 
        cart.id,
        cart.product_id,
        cart.quantity,
        products.name,
        products.price,
        products.image,
        products.stock,
        (cart.quantity * products.price) AS total
      FROM cart
      JOIN products ON cart.product_id = products.id
      ORDER BY cart.id DESC
    `);

        return NextResponse.json(rows);
    } catch (e) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const { product_id } = await request.json();
        const promisePool = mysqlPool.promise();

        const [existing] = await promisePool.query(
            "SELECT * FROM cart WHERE product_id = ?",
            [product_id]
        );

        if (existing.length > 0) {
            await promisePool.query(
                "UPDATE cart SET quantity = quantity + 1 WHERE product_id = ?",
                [product_id]
            );
        } else {
            await promisePool.query(
                "INSERT INTO cart (product_id, quantity) VALUES (?, 1)",
                [product_id]
            );
        }

        return NextResponse.json({ ok: true });
    } catch (e) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}