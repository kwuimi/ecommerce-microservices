"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleRegister = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !password) {
      toast.error("Tous les champs sont obligatoires ❌");
      return;
    }

    if (!emailRegex.test(email)) {
      toast.error("Email invalide ❌");
      return;
    }

    if (password.length < 6) {
      toast.error("Mot de passe trop court (min 6 caractères) ❌");
      return;
    }

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Compte créé avec succès 🎉");

        // 🔥 REDIRECTION VERS LOGIN
        setTimeout(() => {
          router.push("/login");
        }, 1500);

      } else {
        toast.error(data.message || "Erreur lors de l'inscription ❌");
      }

    } catch (error) {
      console.error(error);
      toast.error("Erreur serveur ❌");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-xl w-80">

        <h1 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-violet-600 text-transparent bg-clip-text">
          Inscription
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-3 border rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Mot de passe"
          className="w-full p-2 mb-4 border rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white py-2 rounded hover:opacity-90"
        >
          S’inscrire
        </button>

        {/* 🔥 LIEN LOGIN */}
        <p className="text-sm text-center mt-4">
          Déjà un compte ?{" "}
          <span
            onClick={() => router.push("/login")}
            className="text-blue-600 font-semibold cursor-pointer"
          >
            Se connecter
          </span>
        </p>

      </div>
    </div>
  );
}