import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { jsonBigInt } from "@/lib/api/json";

export const runtime = "nodejs";

export async function GET(_req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;

  const product = await prisma.product.findFirst({
    where: { slug, isActive: true },
    include: {
      brand: true,
      category: true,
      images: { orderBy: { sortOrder: "asc" } },
      reviews: {
        where: { isApproved: true },
        orderBy: { createdAt: "desc" },
        take: 10,
        include: { user: { select: { firstName: true, lastName: true } } },
      },
    },
  });

  if (!product) {
    return NextResponse.json({ message: "Product not found" }, { status: 404 });
  }

  return NextResponse.json(
    jsonBigInt({
      id: product.id,
      title: product.title,
      slug: product.slug,
      description: product.description,
      specs: product.specs,
      features: product.features,
      colors: product.colors,
      warranty: product.warranty,
      price: product.price,
      salePrice: product.salePrice,
      ratingAvg: product.ratingAvg,
      ratingCount: product.ratingCount,
      brand: product.brand,
      category: product.category,
      images: product.images,
      reviews: product.reviews.map((r) => ({
        id: r.id,
        rating: r.rating,
        title: r.title,
        body: r.body,
        createdAt: r.createdAt,
        user: r.user,
      })),
    })
  );
}
