import { connectDB } from "@/lib/mongodb";
import Commande from "@/models/Commande";

export async function POST(req) {
  const { cart, total, deliveryType, deliveryDate } = await req.json();

  await connectDB();

  await Commande.create({
    produits: cart,
    total,
    deliveryType,
    deliveryDate,
  });

  return Response.json({ message: "Commande enregistrée !" });
}