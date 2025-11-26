"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function CartButton() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCount(cart.length);

    const interval = setInterval(() => {
      const updated = JSON.parse(localStorage.getItem("cart")) || [];
      setCount(updated.length);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <Link href="/cart">
      <div className="fixed bottom-6 left-6 bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-full shadow-lg font-bold">
        Cart ({count})
      </div>
    </Link>
  );
}
