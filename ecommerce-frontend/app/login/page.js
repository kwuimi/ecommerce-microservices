"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  // 🔐 Si déjà connecté → redirection
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      router.push("/");
    }
  }, []);

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("Remplis tous les champs ❌");
      return;
    }

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.success) {
        localStorage.setItem("user", JSON.stringify({ email }));

        toast.success("Connexion réussie ");

        // 🔥 REDIRECTION
        router.push("/");
      } else {
        toast.error("Identifiants incorrects, Veuillez réassayer");
      }
    } catch (error) {
      console.error(error);
      toast.error("Erreur serveur ");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-xl w-80">

        <h1 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-violet-600 text-transparent bg-clip-text">
          Connexion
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
          onClick={handleLogin}
          className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white py-2 rounded hover:opacity-90"
        >
          Se connecter
        </button>

        {/* 👇 MESSAGE IMPORTANT */}
        <p className="text-sm text-center mt-4">
          Pas encore de compte ?{" "}
          <span
            onClick={() => router.push("/register")}
            className="text-blue-600 font-semibold cursor-pointer"
          >
            S’inscrire
          </span>
        </p>

      </div>
    </div>
  );
}