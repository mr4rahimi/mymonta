"use client";

import Link from "next/link";
import { useMemo, useRef } from "react";
import ProductCard, { ProductCardData } from "./ProductCard";

export default function NewestProductsSection() {
  // سمپل — بعداً از بک‌اند میاد
  const products: ProductCardData[] = useMemo(
    () => [
      {
        id: "p1",
        title: "شیر ظرفشویی مدل مونتاژ ویژه - طلایی مات",
        imageSrc: "/products/p1.jpg",
        href: "/store/products/p1",
        price: 2890000,
        compareAtPrice: 3590000,
        discountPercent: 20,
        rating: 4.6,
        stock: 12,
      },
      {
        id: "p2",
        title: "شیر روشویی مدل کلاسیک - کروم براق",
        imageSrc: "/products/p2.jpg",
        href: "/store/products/p2",
        price: 1990000,
        compareAtPrice: 2490000,
        discountPercent: 20,
        rating: 4.2,
        stock: 4,
      },
      {
        id: "p3",
        title: "ست شیرآلات ۴ تایی - طراحی یکپارچه",
        imageSrc: "/products/p3.jpg",
        href: "/store/products/p3",
        price: 8990000,
        compareAtPrice: 10990000,
        discountPercent: 18,
        rating: 4.8,
        stock: 2,
      },
      {
        id: "p4",
        title: "شیر حمام مدل مدرن - مشکی مات",
        imageSrc: "/products/p4.jpg",
        href: "/store/products/p4",
        price: 3190000,
        compareAtPrice: 3990000,
        discountPercent: 20,
        rating: 4.4,
        stock: 0,
      },
      {
        id: "p5",
        title: "شیر توالت مدل مینیمال - سفید",
        imageSrc: "/products/p5.jpg",
        href: "/store/products/p5",
        price: 1790000,
        compareAtPrice: 2190000,
        discountPercent: 18,
        rating: 4.1,
        stock: 9,
      },
      {
        id: "p6",
        title: "شیر توالت مدل مینیمال - سفید",
        imageSrc: "/products/p6.jpg",
        href: "/store/products/p5",
        price: 1790000,
        compareAtPrice: 2190000,
        discountPercent: 18,
        rating: 4.1,
        stock: 9,
      },
      {
        id: "p7",
        title: "شیر توالت مدل مینیمال - سفید",
        imageSrc: "/products/p7.jpg",
        href: "/store/products/p5",
        price: 1790000,
        compareAtPrice: 2190000,
        discountPercent: 18,
        rating: 4.1,
        stock: 9,
      },
    ],
    []
  );

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const drag = useRef({ down: false, startX: 0, startScrollLeft: 0, moved: false });

  const onPointerDown = (e: React.PointerEvent) => {
    const el = scrollerRef.current;
    if (!el) return;
    drag.current.down = true;
    drag.current.moved = false;
    drag.current.startX = e.clientX;
    drag.current.startScrollLeft = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const el = scrollerRef.current;
    if (!el || !drag.current.down) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    el.scrollLeft = drag.current.startScrollLeft - dx * 1.1;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const el = scrollerRef.current;
    if (!el) return;
    drag.current.down = false;
    try {
      el.releasePointerCapture(e.pointerId);
    } catch {}
  };

  return (
    <section className="w-full">
      <div className="container mx-auto pt-8">
        {/* باکس حرفه‌ای */}
        <div
  className="
    rounded-3xl
    border border-emerald-200/40
    bg-gradient-to-br
    from-emerald-50/80
    via-emerald-100/60
    to-teal-100/70
    backdrop-blur-xl
    shadow-[0_10px_30px_-10px_rgba(16,185,129,0.35)]
    p-4 md:p-6
  "
>

          <div className="md:flex md:items-stretch md:gap-6">
            {/* Right (desktop) / Top (mobile) */}
            <div className="flex items-center justify-between md:flex-col md:items-start md:justify-center md:w-[260px]">
              <div className="flex flex-col gap-1">
                <h2 className="text-lg md:text-2xl font-extrabold text-zinc-900">
                  جدیدترین محصولات
                </h2>
                <p className="hidden md:block text-sm text-zinc-600">
                  تازه رسیده‌ها و پیشنهادهای جدید فروشگاه
                </p>
              </div>

              <Link
                href="/store/products?sort=newest"
                className="
                  rounded-xl border bg-white px-3 py-2 text-sm font-bold
                  text-zinc-800 shadow-sm hover:shadow transition
                "
              >
                نمایش همه
              </Link>
            </div>

            {/* Slider */}
            <div className="mt-4 md:mt-0 flex-1">
              <div
                ref={scrollerRef}
                className="
                  no-scrollbar
                  flex gap-3 md:gap-4
                  overflow-x-auto scroll-smooth
                  cursor-grab active:cursor-grabbing
                  select-none pb-1
                "
                style={{ WebkitOverflowScrolling: "touch" }}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                aria-label="اسلایدر جدیدترین محصولات"
              >
                {products.map((p) => (
                  <div
                    key={p.id}
                    className="
                      shrink-0
                      basis-[44%]
                      md:basis-[240px]
                    "
                    onClick={(e) => {
                      // اگر کاربر کشیده، کلیک تصادفی فعال نشه
                      if (drag.current.moved) {
                        e.preventDefault();
                        e.stopPropagation();
                      }
                    }}
                  >
                    <ProductCard product={p} />
                  </div>
                ))}
              </div>

              {/* توضیح موبایل: 2.5 کارت => basis 44% تقریبا 2.27، با gap حس 2.5 میده */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
