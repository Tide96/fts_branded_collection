import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

export async function GET(_request, { params }) {
  try {
    const { id } = params;
    const promisePool = mysqlPool.promise();

    const [rows] = await promisePool.query(
      "SELECT * FROM products WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(rows[0]);
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = params;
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

    await promisePool.query(
      `UPDATE products
       SET name = ?, category = ?, price = ?, image = ?, description = ?, rating = ?, stock = ?
       WHERE id = ?`,
      [name, category, price, image, description, rating, stock, id]
    );

    const [rows] = await promisePool.query(
      "SELECT * FROM products WHERE id = ?",
      [id]
    );

    return NextResponse.json(rows[0]);
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = params;
    const promisePool = mysqlPool.promise();

    await promisePool.query("DELETE FROM products WHERE id = ?", [id]);

    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}