"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function HeaderMenu() {
  const [show, setShow] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      setShow(current < lastScroll || current < 10);
      setLastScroll(current);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastScroll]);

  return (
    <nav
      className={`border-b bg-white transition-transform duration-300 ${
        show ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="container mx-auto flex items-center gap-6 py-3 text-sm font-medium">
        <Link href="/store/categories">دسته‌بندی‌ها</Link>
        <Link href="/store/products">محصولات</Link>
        <Link href="/store/brands">برندها</Link>
        <Link href="/configurator">ساخت محصول دلخواه</Link>
        <Link href="/store/offers" className="text-red-600">
          پیشنهاد ویژه
        </Link>
      </div>
    </nav>
  );
}
