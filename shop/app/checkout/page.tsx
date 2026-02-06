"use client";

import { useEffect, useMemo, useState } from "react";
import { getMvpUserId } from "@/lib/mvpUser";

type Cart = any;

export default function CheckoutPage() {
  const [mounted, setMounted] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);

  const total = useMemo(() => {
    if (!cart?.items) return 0;
    return cart.items.reduce((sum: number, it: any) => {
      const unit = Number(it.product.salePrice ?? it.product.price);
      return sum + unit * it.qty;
    }, 0);
  }, [cart]);

  async function safeJson(res: Response) {
  const text = await res.text();
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    return { message: "Invalid JSON from server", raw: text };
  }
}

async function loadCart(uid?: string | null) {
  if (!uid) {
    setLoading(false);
    return;
  }

  setLoading(true);
  const res = await fetch(`/api/cart?userId=${uid}`);
  const data = await safeJson(res);

  if (!res.ok) {
    console.error("cart api error:", data);
    setCart(null);
    setLoading(false);
    alert("خطا در ارتباط با دیتابیس/سرور (cart). لاگ سرور را چک کن.");
    return;
  }

  setCart(data?.cart ?? null);
  setLoading(false);
}


  async function placeOrder() {
    if (!userId) {
      alert("اول /account/mvp-login را انجام بده");
      return;
    }

    setPlacing(true);
    const res = await fetch("/api/checkout/place-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    });
    const data = await res.json();
    setPlacing(false);

    if (!res.ok) {
      alert("خطا: " + (data.message ?? "unknown"));
      return;
    }

    alert(`✅ سفارش ثبت شد: ${data.orderNumber}`);
    await loadCart(userId);
  }

  // فقط بعد از mount شدن، سراغ localStorage برو
  useEffect(() => {
    setMounted(true);
    const uid = getMvpUserId();
    setUserId(uid);
    loadCart(uid);
  }, []);

  // جلوگیری از hydration mismatch
  if (!mounted) {
    return <div className="p-6">در حال آماده‌سازی...</div>;
  }

  if (!userId) {
    return (
      <div className="p-6 max-w-xl mx-auto">
        <h1 className="text-xl font-bold">Checkout</h1>
        <p className="mt-2">
          برای MVP اول برو: <b>/account/mvp-login</b>
        </p>
      </div>
    );
  }

  if (loading) {
    return <div className="p-6">در حال بارگذاری...</div>;
  }

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-4">
      <h1 className="text-xl font-bold">Checkout</h1>

      {!cart || cart.items.length === 0 ? (
        <div>سبد خرید خالی است.</div>
      ) : (
        <>
          <div className="space-y-3">
            {cart.items.map((it: any) => (
              <div key={it.id} className="border rounded p-3 flex gap-3">
                <img
                  src={it.product.images?.[0]?.url ?? "/products/p1.jpg"}
                  className="w-16 h-16 object-cover rounded"
                  alt=""
                />
                <div className="flex-1">
                  <div className="font-semibold">{it.product.title}</div>
                  <div className="text-sm opacity-70">qty: {it.qty}</div>
                </div>
                <div className="text-sm">
                  {Number(
                    it.product.salePrice ?? it.product.price
                  ).toLocaleString("fa-IR")}{" "}
                  تومان
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4 flex items-center justify-between">
            <div className="font-bold">جمع کل</div>
            <div className="font-bold">
              {total.toLocaleString("fa-IR")} تومان
            </div>
          </div>

          <button
            className="w-full rounded bg-black text-white p-3 disabled:opacity-50"
            onClick={placeOrder}
            disabled={placing}
          >
            {placing ? "در حال ثبت سفارش..." : "ثبت سفارش (بدون پرداخت)"}
          </button>
        </>
      )}
    </div>
  );
}
