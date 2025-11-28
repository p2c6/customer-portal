"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function BookingsList() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBookings() {
      try {
        const res = await fetch("http://localhost:4000/bookings", {
          credentials: "include",
        });

        const data = await res.json();
        setBookings(data.bookings || []);
      } catch (err) {
        console.error(err);
        setBookings([]);
      } finally {
        setLoading(false);
      }
    }

    loadBookings();
  }, []);

  if (loading) return <p className="text-gray-600">Loading bookings…</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-600 mb-6">Your Bookings</h1>

      {bookings.length === 0 && (
        <p className="text-gray-600">No bookings found.</p>
      )}

      <div className="grid gap-4">
        {bookings.map((b) => (
          <Link
            key={b.id}
            href={`/bookings/${b.id}`}
            className="block bg-white p-5 rounded-lg shadow-md border border-gray-200 
                       hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <h3 className="text-lg font-semibold text-blue-700">
              {b.title || "Booking"}
            </h3>
            <p className="text-gray-700">Status: {b.status}</p>
            <p className="text-gray-500 text-sm">Date: {b.date}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
