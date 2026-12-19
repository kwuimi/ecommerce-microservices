"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const router = useRouter();
  const [livraisons, setLivraisons] = useState([]);

  const [deliveryType, setDeliveryType] = useState("pickup");
  const [deliveryDate, setDeliveryDate] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(data);
   
     fetch("/api/livraison")
    .then(res => res.json())
    .then(data => setLivraisons(data));
  }, []);

  const removeFromCart = (index) => {
  const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const clearCart = () => {
    localStorage.removeItem("cart");
    setCart([]);
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + item.prix * item.quantite,
    0
  );

  const selected = livraisons.find(l => l.id === deliveryType);
  const deliveryFee = selected ? selected.prix : 0;
  const total = subtotal + deliveryFee;

  const checkout = () => {
  if (cart.length === 0) {
    alert("Panier vide !");
    return;
  }

  localStorage.setItem(
    "order",
    JSON.stringify({
      cart,
      total,
      deliveryType,
      deliveryDate,
    })
  );

  router.push("/confirm");
};

const getMinDate = () => {
const today = new Date();

  // +2 jours
  today.setDate(today.getDate() + 2);

  // si dimanche → lundi
  if (today.getDay() === 0) {
    today.setDate(today.getDate() + 1);
  }

  return today.toISOString().split("T")[0];
};

const getMaxDate = () => {
const today = new Date();
  today.setDate(today.getDate() + 7); // max 7 jours
  return today.toISOString().split("T")[0];
};

  return (
    <div className="flex justify-center p-6">
      <div className="bg-white/90 p-6 rounded-xl shadow w-full max-w-xl">
        <h1 className="text-2xl font-bold mb-4">🛒 Panier</h1>

        {cart.length === 0 ? (
          <p>Panier vide</p>
        ) : (
          <>
           <AnimatePresence>
            {cart.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.3 }}
                className="bg-white/80 backdrop-blur-md p-4 rounded-xl shadow mb-3"
              >
                <h3 className="font-bold">{item.nom}</h3>
                <p>{item.quantite} x {item.prix} $</p>

                <button
                  onClick={() => removeFromCart(index)}
                  className="text-red-500"
                >
                  Supprimer
                </button>
              </motion.div>
            ))}
           </AnimatePresence>

            <h2 className="mt-4">Livraison</h2>

            <select
              onChange={(e) => setDeliveryType(e.target.value)}
              className="border p-2 w-full"
            >
              {livraisons.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.nom} (+{l.prix}$)
                </option>
              ))}
            </select>

            <input
              type="date"
              min={getMinDate()}
              max={getMaxDate()}
              onChange={(e) => setDeliveryDate(e.target.value)}
              className="border p-2 mt-2 w-full rounded"
            />

            <h2 className="mt-4 font-bold">Total : {total} $</h2>

            <button
              onClick={clearCart}
              className="bg-gray-400 text-white p-2 mt-2 w-full rounded"
            >
              Vider
            </button>

            <button
              onClick={checkout}
              className="bg-blue-600 text-white p-2 mt-2 w-full rounded"
            >
              Continuer
            </button>
          </>
        )}
      </div>
    </div>
  );
}