import mongoose from "mongoose";

const CommandeSchema = new mongoose.Schema({
  produits: Array,
  total: Number,
  deliveryType: String,
  deliveryDate: String,
}, { timestamps: true });

export default mongoose.models.Commande || mongoose.model("Commande", CommandeSchema);