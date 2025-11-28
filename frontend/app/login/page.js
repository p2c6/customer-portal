"use client";

import { useState } from "react";
import { useRouter } from "next/navigation"; 

export default function Login() {
  const router = useRouter();                  

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  async function submit(e) {
    e.preventDefault();

    const r = await fetch("http://localhost:4000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, phone }),
      credentials: "include",
    });

    if (r.ok) {
      router.push("/bookings");                
    } else {
      const error = await r.json();
      alert("Login failed: " + (error?.error || "Unknown error"));
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md border border-blue-100">
        
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Customer Portal
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Login to access your bookings and messages.
        </p>

        <form onSubmit={submit} className="space-y-5">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              value={phone}
              required
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your phone number"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md"
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
}
