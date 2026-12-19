"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

export default function Confirm() {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const router = useRouter();

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("order"));
      setOrder(data);
    } catch (error) {
      console.error("Erreur localStorage :", error);
      setOrder(null);
    }
  }, []);

  const confirmOrder = async () => {
    // 🔒 Sécurité : vérifier données
    if (!order || !order.cart || order.cart.length === 0) {
      toast.error("Commande invalide ❌");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(order),
      });

      if (!res.ok) {
        throw new Error("Erreur serveur");
      }

      // ✅ succès
      setLoading(false);
      setSuccess(true);

      toast.success("Commande validée 🎉");

      setTimeout(() => {
        localStorage.removeItem("cart");
        localStorage.removeItem("order");
        router.push("/orders");
      }, 1500);

    } catch (error) {
      console.error(error);

      setLoading(false);
      toast.error("Erreur lors de la commande ❌");
    }
  };

  // ⏳ Chargement initial
  if (!order) {
    return <p className="text-center mt-10">Chargement...</p>;
  }

  // 🔄 Loader pendant traitement
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full"
        />

        <p className="mt-4 text-lg font-semibold">
          Traitement de votre commande...
        </p>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center p-6 min-h-screen">
      <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl w-full max-w-xl">

        <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-violet-600 text-transparent bg-clip-text">
          📄 Confirmation
        </h1>

        {order.cart.map((item, i) => (
          <div key={i} className="border-b py-3">
            <p className="font-semibold">{item.nom}</p>
            <p>{item.quantite} x {item.prix} $</p>
            <p className="text-gray-500">Type : {item.type}</p>
          </div>
        ))}

        <div className="mt-4">
          <p>Livraison : {order.deliveryType}</p>
          <p>Date : {order.deliveryDate}</p>
        </div>

        <h2 className="text-xl font-bold mt-6 text-blue-600">
          Total : {order.total} $
        </h2>

        {/* ✅ Bouton */}
        <motion.button
          onClick={confirmOrder}
          whileTap={{ scale: 0.95 }}
          disabled={success}
          className="w-full mt-6 bg-gradient-to-r from-blue-600 to-violet-600 text-white py-2 rounded-xl disabled:opacity-50"
        >
          {success ? "Commande validée ✔" : "Confirmer la commande"}
        </motion.button>

        {/* 🎉 Animation succès */}
        {success && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-green-500 text-5xl text-center mt-4"
          >
            ✔
          </motion.div>
        )}
      </div>
    </div>
  );
}