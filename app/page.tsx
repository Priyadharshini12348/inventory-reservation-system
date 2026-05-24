"use client";

import { useEffect, useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  stock: {
    warehouseId: string;
    warehouseName: string;
    availableStock: number;
  }[];
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingId, setLoadingId] = useState("");

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  const reserveProduct = async (
    productId: string,
    warehouseId: string
  ) => {
    setLoadingId(`${productId}-${warehouseId}`);

    const res = await fetch("/api/reservations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId,
        warehouseId,
        quantity: 1,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error);
      setLoadingId("");
      return;
    }

    window.location.href = `/checkout/${data.id}`;
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white px-8 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-10 text-center">
          Inventory Reservation System
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-lg"
            >
              <h2 className="text-2xl font-semibold mb-2">
                {product.name}
              </h2>

              <p className="text-green-400 text-xl mb-6">
                ₹{product.price.toLocaleString()}
              </p>

              <div className="space-y-4">
                {product.stock.map((stock) => (
                  <div
                    key={stock.warehouseId}
                    className="flex items-center justify-between bg-slate-800 rounded-xl p-4"
                  >
                    <div>
                      <p className="font-medium">
                        {stock.warehouseName}
                      </p>
                      <p className="text-sm text-slate-400">
                        {stock.availableStock} available
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        reserveProduct(product.id, stock.warehouseId)
                      }
                      disabled={
                        loadingId ===
                        `${product.id}-${stock.warehouseId}`
                      }
                      className="bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded-lg font-medium disabled:opacity-50"
                    >
                      {loadingId ===
                      `${product.id}-${stock.warehouseId}`
                        ? "Reserving..."
                        : "Reserve"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}