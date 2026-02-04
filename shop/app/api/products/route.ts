import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { jsonBigInt } from "@/lib/api/json";

export const runtime = "nodejs";

function toInt(v: string | null, fallback: number) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = url.searchParams.get("q")?.trim();
  const category = url.searchParams.get("category")?.trim(); // category slug
  const brand = url.searchParams.get("brand")?.trim(); // brand slug
  const sort = url.searchParams.get("sort")?.trim() ?? "newest";

  const page = Math.max(1, toInt(url.searchParams.get("page"), 1));
  const pageSize = Math.min(48, Math.max(1, toInt(url.searchParams.get("pageSize"), 12)));

  const minPriceStr = url.searchParams.get("minPrice");
  const maxPriceStr = url.searchParams.get("maxPrice");

  const where: any = {
    isActive: true,
  };

  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
    ];
  }

  if (category) {
    where.category = { slug: category };
  }

  if (brand) {
    where.brand = { slug: brand };
  }

  // قیمت موثر برای فیلتر: اگر salePrice موجوده، همون؛ وگرنه price.
  // در Prisma ساده‌ترینش اینه که همزمان هر دو فیلد رو فیلتر کنیم:
  // minPrice => (salePrice >= minPrice) OR (salePrice is null AND price >= minPrice)
  const minPrice = minPriceStr ? BigInt(minPriceStr) : null;
  const maxPrice = maxPriceStr ? BigInt(maxPriceStr) : null;

  if (minPrice !== null || maxPrice !== null) {
    where.AND = where.AND ?? [];

    if (minPrice !== null) {
      where.AND.push({
        OR: [
          { salePrice: { gte: minPrice } },
          { AND: [{ salePrice: null }, { price: { gte: minPrice } }] },
        ],
      });
    }

    if (maxPrice !== null) {
      where.AND.push({
        OR: [
          { salePrice: { lte: maxPrice } },
          { AND: [{ salePrice: null }, { price: { lte: maxPrice } }] },
        ],
      });
    }
  }

  let orderBy: any = { createdAt: "desc" };
  if (sort === "price_asc") orderBy = [{ salePrice: "asc" }, { price: "asc" }];
  if (sort === "price_desc") orderBy = [{ salePrice: "desc" }, { price: "desc" }];

  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy,
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: {
        brand: { select: { title: true, slug: true, logoUrl: true } },
        category: { select: { title: true, slug: true } },
        images: { orderBy: { sortOrder: "asc" }, take: 1 },
      },
    }),
    prisma.product.count({ where }),
  ]);

  return NextResponse.json(
    jsonBigInt({
      page,
      pageSize,
      total,
      items: items.map((p) => ({
        id: p.id,
        title: p.title,
        slug: p.slug,
        price: p.price,
        salePrice: p.salePrice,
        ratingAvg: p.ratingAvg,
        ratingCount: p.ratingCount,
        brand: p.brand,
        category: p.category,
        image: p.images[0]?.url ?? null,
      })),
    })
  );
}
