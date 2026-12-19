export default function Success() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-3xl font-bold text-green-600">
         Commande confirmée !
      </h1>

      <p className="mt-4 text-gray-600">
        Merci pour votre achat 
      </p>

      <a
        href="/"
        className="mt-6 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Retour à l'accueil
      </a>
    </div>
  );
}