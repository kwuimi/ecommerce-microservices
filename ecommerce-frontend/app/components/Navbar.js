"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [count, setCount] = useState(0);

  // 🔥 LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/login");
    setTimeout(() => {
      window.location.reload();
    }, 100);
  };

  useEffect(() => {
    const updateCart = () => {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      setCount(cart.length);
    };

    updateCart();

    window.addEventListener("storage", updateCart);

    return () => {
      window.removeEventListener("storage", updateCart);
    };
  }, []);

  return (
    <nav className="flex justify-between items-center p-8 bg-gradient-to-r from-blue-700 to-violet-700 text-white shadow-md">

      <Link href="/" className="text-4xl md:text-5xl font-extrabold shine-text">
        KDYL'S Shop
      </Link>
      
      <div className="flex gap-6 items-center">

        <Link href="/" className="hover:underline text-lg font-bold">
          Accueil
        </Link>

        <div className="relative">
          <Link href="/cart" className="hover:underline text-lg font-bold">
            Panier
          </Link>

          {count > 0 && (
            <motion.span
              key={count}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full"
            >
              {count}
            </motion.span>
          )}
        </div>

        <Link href="/orders" className="hover:underline text-lg font-bold">
          Commandes
        </Link>

        <button
          onClick={handleLogout}
          className="bg-white text-blue-700 px-3 py-1 rounded-lg font-semibold hover:scale-105 transition"
        >
          Logout
        </button>

      </div>
    </nav>
  );
}