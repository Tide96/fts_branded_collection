import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

export async function GET() {
    try {
        const promisePool = mysqlPool.promise();

        const [rows] = await promisePool.query(
            "SELECT * FROM products ORDER BY id DESC"
        );

        return NextResponse.json(rows);
    } catch (e) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const body = await request.json();

        const {
            name,
            category,
            price,
            image,
            description,
            rating,
            stock,
        } = body;

        const promisePool = mysqlPool.promise();

        const [result] = await promisePool.query(
            `INSERT INTO products 
       (name, category, price, image, description, rating, stock)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [name, category, price, image, description, rating, stock]
        );

        const [rows] = await promisePool.query(
            "SELECT * FROM products WHERE id = ?",
            [result.insertId]
        );

        return NextResponse.json(rows[0], { status: 201 });
    } catch (e) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}