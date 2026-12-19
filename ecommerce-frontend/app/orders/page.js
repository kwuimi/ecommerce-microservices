"use client";

import { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("/api/commandes")
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  return (
    <div className="flex justify-center items-center p-6">
  <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl w-full max-w-xl">

    <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-violet-600 text-transparent bg-clip-text">
      📦 Mes Commandes
    </h1>

        {orders.length === 0 ? (
          <p className="text-center text-gray-500">
            Aucune commande pour le moment
          </p>
        ) : (
          orders.map((order, index) => (
            <div
              key={index}
              className="border-b py-4"
            >
              <h3 className="font-semibold text-lg text-blue-600">
                Total : {order.total} $
              </h3>

              <p className="text-gray-600">
                Livraison : {order.deliveryType}
              </p>

              <p className="text-gray-600">
                Date : {order.deliveryDate}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}