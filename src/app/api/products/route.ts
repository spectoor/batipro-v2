import { NextResponse } from "next/server";
import { fetchProducts } from "@/lib/sheets";

export const revalidate = 600; // 10 minutes

export async function GET() {
  try {
    const data = await fetchProducts();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}
