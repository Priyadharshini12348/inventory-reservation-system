"use client";

import { useEffect, useState } from "react";

export default function CheckoutPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [timeLeft, setTimeLeft] = useState(600);
  const [reservationId, setReservationId] = useState("");
  const [loading, setLoading] = useState("");

  useEffect(() => {
    params.then((p) => setReservationId(p.id));
  }, [params]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          alert("Reservation expired");
          window.location.href = "/";
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const confirmPurchase = async () => {
    setLoading("confirm");

    const res = await fetch(
      `/api/reservations/${reservationId}/confirm`,
      {
        method: "POST",
      }
    );

    if (res.ok) {
      alert("Purchase confirmed!");
      window.location.href = "/";
    } else {
      const data = await res.json();
      alert(data.error);
      setLoading("");
    }
  };

  const cancelReservation = async () => {
    setLoading("cancel");

    const res = await fetch(
      `/api/reservations/${reservationId}/release`,
      {
        method: "POST",
      }
    );

    if (res.ok) {
      alert("Reservation cancelled");
      window.location.href = "/";
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-10 w-full max-w-lg shadow-xl text-center">
        <h1 className="text-3xl font-bold mb-6">
          Checkout Reservation
        </h1>

        <div className="bg-slate-800 rounded-xl p-4 mb-8">
          <p className="text-slate-300 text-sm mb-2">
            Reservation expires in
          </p>

          <p className="text-4xl font-bold text-red-400">
            {Math.floor(timeLeft / 60)}:
            {(timeLeft % 60).toString().padStart(2, "0")}
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={confirmPurchase}
            disabled={loading !== ""}
            className="flex-1 bg-green-600 hover:bg-green-500 py-3 rounded-xl font-semibold disabled:opacity-50"
          >
            {loading === "confirm"
              ? "Confirming..."
              : "Confirm Purchase"}
          </button>

          <button
            onClick={cancelReservation}
            disabled={loading !== ""}
            className="flex-1 bg-red-600 hover:bg-red-500 py-3 rounded-xl font-semibold disabled:opacity-50"
          >
            {loading === "cancel"
              ? "Cancelling..."
              : "Cancel"}
          </button>
        </div>
      </div>
    </main>
  );
}