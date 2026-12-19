import { connectDB } from "@/lib/mongodb";
import Commande from "@/models/Commande";

export async function GET() {
  try {
    await connectDB();

    const commandes = await Commande.find().sort({ createdAt: -1 });

    return Response.json(commandes);

  } catch (error) {
    console.error("ERREUR API COMMANDES:", error);

    return Response.json({ error: "Erreur serveur" }, { status: 500 });
  }
}