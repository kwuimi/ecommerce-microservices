import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    await connectDB();

    const user = await User.findOne({ email });

    if (!user) {
      return Response.json({
        success: false,
        message: "Utilisateur non trouvé",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return Response.json({
        success: false,
        message: "Mot de passe incorrect",
      });
    }

    // ✅ IMPORTANT
    return Response.json({
      success: true,
      user: {
        email: user.email,
      },
    });

  } catch (error) {
    console.error(error);
    return Response.json({
      success: false,
      message: "Erreur serveur",
    });
  }
}