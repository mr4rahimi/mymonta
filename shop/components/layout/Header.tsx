"use client";

import HeaderTop from "./HeaderTop";
import HeaderMenu from "./HeaderMenu";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white">
      <HeaderTop />
      <HeaderMenu />
    </header>
  );
}
