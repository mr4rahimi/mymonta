import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { jsonBigInt } from "@/lib/api/json";

export const runtime = "nodejs";

export async function GET(req: Request) {

  try{
    const url = new URL(req.url);
  const userId = url.searchParams.get("userId");
  if (!userId) return NextResponse.json({ message: "userId required" }, { status: 400 });

  const cart = await prisma.cart.findFirst({
    where: { userId },
    include: {
      items: {
        include: {
          product: { include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } } },
          assembled: true,
        },
      },
    },
  });

  return NextResponse.json(jsonBigInt({ cart }));

  } catch (e: any) {
    console.error(e);
    return NextResponse.json(
      { message: "DB timeout or error", code: e?.code, detail: e?.message },
      { status: 500 }
    );
  }
  
}
