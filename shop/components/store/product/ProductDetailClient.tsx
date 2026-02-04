"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, ChevronLeft, CheckCircle2, XCircle, ShoppingCart } from "lucide-react";
import ProductCard, { ProductCardData } from "@/components/store/ProductCard";

type Media =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; poster?: string };

type ProductDetail = {
  id: string;
  slug: string;
  title: string;
  breadcrumb: { title: string; href: string }[];
  rating: number; // 1..5
  stock: number;

  price: number;
  compareAtPrice?: number;
  discountPercent?: number;

  highlights: string[];
  specs: { key: string; value: string }[];

  description: string;
  review: string;

  media: Media[];
};

function formatToman(n: number) {
  return `${n.toLocaleString("fa-IR")} تومان`;
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function ProductDetailClient() {
  // ---- sample product ----
  const product: ProductDetail = useMemo(
    () => ({
      id: "p1",
      slug: "p1",
      title: "شیر ظرفشویی مونتاژی - طلایی مات (مدل لوکس)",
      breadcrumb: [
        { title: "فروشگاه", href: "/store" },
        { title: "محصولات", href: "/store/products" },
        { title: "شیر ظرفشویی", href: "/store/categories/faucet" },
      ],
      rating: 4.6,
      stock: 7,
      price: 2890000,
      compareAtPrice: 3590000,
      discountPercent: 20,
      highlights: [
        "بدنه برنجی با آبکاری مقاوم",
        "کارتریج سرامیکی با عمر بالا",
        "قابلیت مونتاژ رنگ/متریال",
        "گارانتی معتبر + خدمات پس از فروش",
      ],
      specs: [
        { key: "جنس بدنه", value: "برنج" },
        { key: "رنگ", value: "طلایی مات" },
        { key: "نوع کارتریج", value: "سرامیکی" },
        { key: "نوع نصب", value: "روکار" },
      ],
      description:
        "این محصول یک نمونه از قابلیت مونتاژ در mymonta است. شما می‌توانید رنگ و متریال و قطعات را انتخاب کرده و محصول دلخواهتان را بسازید. کیفیت ساخت و آبکاری برای استفاده طولانی‌مدت طراحی شده است.",
      review:
        "در بررسی تخصصی، کیفیت آبکاری و دقت مونتاژ قطعات بسیار خوب است. اهرم نرم و روان بوده و در استفاده روزمره حس محصول پریمیوم را منتقل می‌کند. در کنار طراحی مینیمال، هماهنگی با ست‌های دیگر نیز عالی است.",
      media: [
        { type: "image", src: "/products/p1.jpg", alt: "نمای اصلی محصول" },
        { type: "image", src: "/products/p2.jpg", alt: "نمای دیگر" },
        { type: "image", src: "/products/p3.jpg", alt: "جزئیات محصول" },
        { type: "video", src: "/products/sample.mp4", poster: "/products/p4.jpg" }, // اگر ویدئو نداری حذفش کن
        { type: "image", src: "/products/p5.jpg", alt: "نمای نصب" },
      ],
    }),
    []
  );

  // ---- media selection ----
// ---- media (video first) ----
const sortedMedia = useMemo(() => {
  const vids = product.media.filter((m) => m.type === "video");
  const imgs = product.media.filter((m) => m.type === "image");
  return [...vids, ...imgs];
}, [product.media]);

// ---- media selection ----
const [activeIndex, setActiveIndex] = useState(0);
const safeIndex = clamp(activeIndex, 0, Math.max(0, sortedMedia.length - 1));
const active = sortedMedia[safeIndex];



  // ---- zoom ----
  const [zoomOn, setZoomOn] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x: clamp(x, 0, 100), y: clamp(y, 0, 100) });
  };

  // ---- sticky tab nav refs ----
  const introRef = useRef<HTMLDivElement | null>(null);
  const reviewRef = useRef<HTMLDivElement | null>(null);
  const specsRef = useRef<HTMLDivElement | null>(null);
  const commentsRef = useRef<HTMLDivElement | null>(null);

  const scrollTo = (ref: React.RefObject<HTMLElement | null>) => {
    const el = ref.current;
    if (!el) return;
    // offset زیر هدر sticky
    const y = el.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const hasDiscount =
    typeof product.compareAtPrice === "number" && product.compareAtPrice > product.price;

  const discount =
    typeof product.discountPercent === "number"
      ? product.discountPercent
      : hasDiscount && product.compareAtPrice
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : undefined;

  const stockLabel = product.stock > 0 ? "موجود" : "ناموجود";

  // ---- similar products (sample) ----
  const similar: ProductCardData[] = useMemo(
    () => [
      {
        id: "s1",
        title: "شیر روشویی مدرن - کروم",
        imageSrc: "/products/p2.jpg",
        href: "/store/products/p2",
        price: 1990000,
        compareAtPrice: 2490000,
        discountPercent: 20,
        rating: 4.2,
        stock: 5,
      },
      {
        id: "s2",
        title: "ست شیرآلات ۴ تایی یکپارچه",
        imageSrc: "/products/p3.jpg",
        href: "/store/products/p3",
        price: 8990000,
        compareAtPrice: 10990000,
        discountPercent: 18,
        rating: 4.8,
        stock: 2,
      },
      {
        id: "s3",
        title: "شیر حمام مشکی مات",
        imageSrc: "/products/p4.jpg",
        href: "/store/products/p4",
        price: 3190000,
        compareAtPrice: 3990000,
        discountPercent: 20,
        rating: 4.4,
        stock: 0,
      },
      {
        id: "s4",
        title: "شیر توالت سفید",
        imageSrc: "/products/p5.jpg",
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

  // slider drag-only for similar
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const drag = useRef({ down: false, startX: 0, startScrollLeft: 0, moved: false });
   

  const thumbsRef = useRef<HTMLDivElement | null>(null);

const scrollThumbs = (dir: "left" | "right") => {
  const el = thumbsRef.current;
  if (!el) return;
  const amount = 240; // اندازه حرکت هر کلیک
  el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
};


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
    <div className="container mx-auto max-w-[1400px] py-6 md:py-8">
      {/* breadcrumb */}
      <nav className="mb-4 text-xs text-zinc-600">
        <ol className="flex flex-wrap items-center gap-1">
          {product.breadcrumb.map((b, i) => (
            <li key={b.href} className="flex items-center gap-1">
              <Link href={b.href} className="hover:text-black">
                {b.title}
              </Link>
              {i < product.breadcrumb.length - 1 && <ChevronLeft size={14} className="opacity-60" />}
            </li>
          ))}
        </ol>
      </nav>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Column 1: gallery */}
        <section className="lg:col-span-4">
          <div className="rounded-3xl border bg-white shadow-sm p-4">
            {/* main media */}
            <div
              className="relative overflow-hidden rounded-2xl bg-zinc-100"
              onMouseEnter={() => setZoomOn(true)}
              onMouseLeave={() => setZoomOn(false)}
              onMouseMove={onMove}
            >
              <div className="relative aspect-square w-full">
                {active.type === "image" ? (
                  <Image
                    src={active.src}
                    alt={active.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                    priority
                  />
                ) : (
                  <video
                    className="absolute inset-0 h-full w-full object-cover"
                    controls
                    poster={active.poster}
                  >
                    <source src={active.src} />
                  </video>
                )}

                {/* zoom layer (only for images) */}
                {active.type === "image" && zoomOn && (
                  <div
                    className="absolute inset-0 hidden md:block"
                    style={{
                      backgroundImage: `url(${active.src})`,
                      backgroundRepeat: "no-repeat",
                      backgroundSize: "220%",
                      backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                      cursor: "zoom-in",
                    }}
                  />
                )}
              </div>
            </div>

            {/* thumbs */}
            {/* thumbs (slider) */}
{/* thumbs */}
<div className="mt-4 relative">
  {/* desktop arrows */}
  <button
    type="button"
    onClick={() => scrollThumbs("left")}
    className="
      hidden md:inline-flex
      absolute -left-2 top-1/2 -translate-y-1/2 z-10
      h-9 w-9 items-center justify-center
      rounded-full border bg-white shadow-sm
      hover:bg-zinc-50 transition
    "
    aria-label="قبلی"
  >
    <ChevronLeft size={18} />
  </button>

  <button
    type="button"
    onClick={() => scrollThumbs("right")}
    className="
      hidden md:inline-flex
      absolute -right-2 top-1/2 -translate-y-1/2 z-10
      h-9 w-9 items-center justify-center
      rounded-full border bg-white shadow-sm
      hover:bg-zinc-50 transition
    "
    aria-label="بعدی"
  >
    {/* در RTL همین ChevronLeft هم می‌تونه باشه، ولی برای حس بهتر می‌چرخونیم */}
    <ChevronLeft size={18} className="rotate-180" />
  </button>

  <div
    ref={thumbsRef}
    className="overflow-x-auto no-scrollbar pb-1 px-1 scroll-smooth"
    style={{ WebkitOverflowScrolling: "touch" }}
  >
    <div className="flex gap-2 min-w-max">
      {sortedMedia.map((m, i) => {
        const isActive = i === activeIndex;
        return (
          <button
            key={i}
            type="button"
            onClick={() => setActiveIndex(i)}
            className={`
              shrink-0 rounded-2xl border bg-white p-1
              ${isActive ? "border-zinc-900" : "border-zinc-200 hover:border-zinc-400"}
              transition
            `}
          >
            <div className="relative h-16 w-16 overflow-hidden rounded-xl bg-zinc-100">
              {m.type === "image" ? (
                <Image src={m.src} alt={m.alt} fill className="object-cover" />
              ) : (
                <div className="relative flex h-full w-full items-center justify-center">
                  {m.poster ? (
                    <Image src={m.poster} alt="ویدئو" fill className="object-cover opacity-80" />
                  ) : null}
                  <div className="absolute inset-0 bg-black/15" />
                  <div className="relative rounded-full bg-white/90 px-2 py-1 text-[11px] font-extrabold text-zinc-900">
                    ▶ ویدئو
                  </div>
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  </div>
</div>


          </div>
        </section>

        {/* Column 2: info */}
        <section className="lg:col-span-5">
          <div className="rounded-3xl border bg-white shadow-sm p-5">
            <h1 className="text-lg md:text-2xl font-extrabold text-zinc-900 leading-relaxed">
              {product.title}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
              <div className="inline-flex items-center gap-1 rounded-full bg-zinc-50 border px-3 py-1 font-extrabold">
                <Star className="text-yellow-500" size={16} fill="currentColor" />
                {product.rating.toFixed(1)}
              </div>

              <div
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-extrabold ${
                  product.stock > 0
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-zinc-900 text-white border-zinc-900"
                }`}
              >
                {product.stock > 0 ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                {stockLabel}
                {product.stock > 0 ? `: ${product.stock.toLocaleString("fa-IR")}` : ""}
              </div>
            </div>

            <div className="mt-6">
              <div className="text-sm font-extrabold text-zinc-900">ویژگی‌های محصول</div>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700 leading-7">
                {product.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-900" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Column 3: buy box (sticky) */}
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-24 rounded-3xl border bg-white shadow-sm p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="text-sm font-extrabold text-zinc-900">قیمت</div>
              {typeof discount === "number" && discount > 0 && (
                <div className="rounded-full bg-rose-600 px-3 py-1 text-xs font-extrabold text-white">
                  %{discount}-
                </div>
              )}
            </div>

            <div className="mt-3">
              <div className="text-2xl font-extrabold text-zinc-900">
                {formatToman(product.price)}
              </div>

              {hasDiscount && product.compareAtPrice != null && (
                <div className="mt-1 text-sm font-bold text-zinc-500 line-through">
                  {formatToman(product.compareAtPrice)}
                </div>
              )}
            </div>

            <div className="mt-4 rounded-2xl border bg-zinc-50 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-bold text-zinc-700">امتیاز</span>
                <span className="font-extrabold text-zinc-900">{product.rating.toFixed(1)} از ۵</span>
              </div>

              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="font-bold text-zinc-700">وضعیت</span>
                <span className={`font-extrabold ${product.stock > 0 ? "text-emerald-700" : "text-zinc-900"}`}>
                  {stockLabel}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="
                mt-5 w-full
                inline-flex items-center justify-center gap-2
                rounded-2xl bg-zinc-900 py-3
                text-sm font-extrabold text-white
                hover:bg-black transition
                disabled:opacity-50 disabled:cursor-not-allowed
              "
              disabled={product.stock <= 0}
            >
              <ShoppingCart size={18} />
              افزودن به سبد خرید
            </button>

            <div className="mt-3 text-xs text-zinc-600 leading-6">
              پرداخت امن · ارسال سریع · امکان مرجوعی طبق قوانین فروشگاه
            </div>
          </div>
        </aside>
      </div>

      
      
      {/* sections */}

      {/* Tabs + Sections aligned with 3-column layout */}
<div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
  {/* content (9 cols) */}
  <div className="lg:col-span-9 space-y-6">
    {/* sticky tabs (only content width) */}
    <div className="hidden lg:block sticky top-[72px] z-30">
      <div className="rounded-2xl border bg-white/90 backdrop-blur shadow-sm">
        <div className="flex items-center gap-2 px-3 py-2">
          {[
            { label: "معرفی", ref: introRef },
            { label: "بررسی تخصصی", ref: reviewRef },
            { label: "مشخصات", ref: specsRef },
            { label: "دیدگاه‌ها", ref: commentsRef },
          ].map((t) => (
            <button
              key={t.label}
              type="button"
              onClick={() => scrollTo(t.ref)}
              className="
                rounded-xl px-4 py-2 text-sm font-extrabold
                text-zinc-700 hover:bg-zinc-100 hover:text-black transition
              "
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </div>

    <section ref={introRef} className="rounded-3xl border bg-white shadow-sm p-5">
      <h2 className="text-base font-extrabold text-zinc-900">معرفی</h2>
      <p className="mt-3 text-sm text-zinc-700 leading-8">{product.description}</p>
    </section>

    <section ref={reviewRef} className="rounded-3xl border bg-white shadow-sm p-5">
      <h2 className="text-base font-extrabold text-zinc-900">بررسی تخصصی</h2>
      <p className="mt-3 text-sm text-zinc-700 leading-8">{product.review}</p>
    </section>

    <section ref={specsRef} className="rounded-3xl border bg-white shadow-sm p-5">
      <h2 className="text-base font-extrabold text-zinc-900">مشخصات</h2>
      <div className="mt-4 overflow-hidden rounded-2xl border">
        <table className="w-full text-sm">
          <tbody>
            {product.specs.map((s, i) => (
              <tr key={s.key} className={i % 2 === 0 ? "bg-zinc-50" : "bg-white"}>
                <td className="w-40 md:w-56 p-3 font-extrabold text-zinc-800">{s.key}</td>
                <td className="p-3 text-zinc-700">{s.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    <section ref={commentsRef} className="rounded-3xl border bg-white shadow-sm p-5">
      <h2 className="text-base font-extrabold text-zinc-900">دیدگاه‌ها</h2>
      <div className="mt-3 text-sm text-zinc-700">
        فعلاً نمونه است. بعداً سیستم نظرات را اضافه می‌کنیم.
      </div>
    </section>

    <section className="rounded-3xl border bg-white shadow-sm p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-extrabold text-zinc-900">محصولات مشابه</h2>
        <Link href="/store/products" className="text-sm font-extrabold text-zinc-700 hover:text-black">
          مشاهده همه
        </Link>
      </div>

      <div
        ref={scrollerRef}
        className="
          no-scrollbar mt-4 flex gap-3 md:gap-4
          overflow-x-auto scroll-smooth
          cursor-grab active:cursor-grabbing select-none pb-1
        "
        style={{ WebkitOverflowScrolling: "touch" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {similar.map((p) => (
          <div
            key={p.id}
            className="shrink-0 basis-[44%] md:basis-[240px]"
            onClick={(e) => {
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
    </section>
  </div>

  {/* right column spacer (keeps layout consistent; buy box already sticky above) */}
  <div className="hidden lg:block lg:col-span-3" />
</div>



      {/* Mobile bottom bar (fixed) */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t bg-white/95 backdrop-blur">
        <div className="container mx-auto max-w-[1400px] px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-bold text-zinc-600">قیمت</div>
            <div className="text-base font-extrabold text-zinc-900 truncate">
              {formatToman(product.price)}
            </div>
          </div>

          <button
            type="button"
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-extrabold text-white disabled:opacity-50"
            disabled={product.stock <= 0}
          >
            <ShoppingCart size={18} />
            افزودن به سبد
          </button>
        </div>
      </div>

      {/* bottom padding so content not hidden behind mobile bar */}
      <div className="lg:hidden h-20" />
    </div>
  );
}
