"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

type Produit = {
  id: number;
  nom: string;
  description: string;
  prix: number;
};

export default function Home() {
  const [produits, setProduits] = useState<Produit[]>([]);
  const [loading, setLoading] = useState(true);

  const [quantites, setQuantites] = useState<{ [key: number]: number }>({});
  const [types, setTypes] = useState<{ [key: number]: string }>({});

  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("user");

    // 🔐 protection login
    if (!user) {
      router.push("/login");
      return;
    }

    // 📦 fetch produits
    fetch("http://127.0.0.1:8000/api/produits/")
      .then((res) => res.json())
      .then((data) => {
        setProduits(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Erreur chargement produits ❌");
        setLoading(false);
      });
  }, []);

  const handleQuantiteChange = (id: number, value: string) => {
    setQuantites({ ...quantites, [id]: parseInt(value) });
  };

  const handleTypeChange = (id: number, value: string) => {
    setTypes({ ...types, [id]: value });
  };

  const addToCart = (produit: Produit) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const quantite = quantites[produit.id] || 1;
    const type = types[produit.id] || "petit";

    cart.push({
      ...produit,
      quantite,
      type,
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    toast.success("Ajouté au panier 🛒");
  };

  // ⏳ loader
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold text-center mb-10 bg-gradient-to-r from-blue-600 to-violet-600 text-transparent bg-clip-text">
        Nos Produits
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {produits.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition duration-300"
          >
            <h2 className="text-xl font-semibold text-gray-800">
              {p.nom}
            </h2>

            <p className="text-gray-500 mt-2">
              {p.description}
            </p>

            <p className="text-lg font-bold mt-4 text-blue-600">
              {p.prix} $
            </p>

            {/* TYPE */}
            <select
              onChange={(e) => handleTypeChange(p.id, e.target.value)}
              className="w-full mt-3 border p-2 rounded"
            >
              <option value="petit">Petit</option>
              <option value="moyen">Moyen</option>
              <option value="grand">Grand</option>
            </select>

            {/* QUANTITÉ */}
            <input
              type="number"
              min="1"
              defaultValue={1}
              onChange={(e) => handleQuantiteChange(p.id, e.target.value)}
              className="w-full mt-2 border p-2 rounded"
            />

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => addToCart(p)}
              className="w-full mt-4 bg-gradient-to-r from-blue-600 to-violet-600 text-white py-2 rounded-xl"
            >
              Ajouter au panier
            </motion.button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}