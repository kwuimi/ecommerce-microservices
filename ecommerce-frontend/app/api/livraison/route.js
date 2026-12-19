export async function GET() {
  // Simulation SOAP
  return Response.json([
    {
      id: "pickup",
      nom: "Récupération",
      prix: 0,
      delai: "2 jours",
    },
    {
      id: "home",
      nom: "Livraison à domicile",
      prix: 12,
      delai: "2 jours",
    },
  ]);
}