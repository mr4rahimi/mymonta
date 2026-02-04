"use client";

import Link from "next/link";
import { ShoppingCart, User, Search } from "lucide-react";

export default function HeaderTop() {
  return (
    <div className="border-b bg-white">
      <div className="container mx-auto flex items-center justify-between gap-4 py-3">

        {/* Logo */}
        <Link href="/store" className="text-2xl font-bold">
          mymonta
        </Link>

        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-xl">
          <div className="relative w-full">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="جستجوی محصول..."
              className="w-full rounded-lg border px-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link href="/account">
            <User />
          </Link>

          <Link href="/checkout/cart" className="relative">
            <ShoppingCart />
            <span className="absolute -top-2 -left-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white">
              0
            </span>
          </Link>
        </div>

      </div>
    </div>
  );
}
