import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // ✅ Validation
    if (!email || !password) {
      return Response.json({ success: false, message: "Champs requis" });
    }

    if (!emailRegex.test(email)) {
      return Response.json({ success: false, message: "Email invalide" });
    }

    if (password.length < 6) {
      return Response.json({ success: false, message: "Mot de passe trop court" });
    }

    await connectDB();

    // ✅ Vérifie si utilisateur existe
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return Response.json({ success: false, message: "Email déjà utilisé" });
    }

    // ✅ Hash
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Création
    await User.create({
      email,
      password: hashedPassword,
    });

    return Response.json({ success: true });

  } catch (error) {
    console.error(error);
    return Response.json({ success: false });
  }
}