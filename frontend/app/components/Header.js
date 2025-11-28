"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("http://localhost:4000/auth/check", {
          credentials: "include",
        });
        const data = await res.json();
        setIsAuthenticated(data.authenticated);
      } catch (error) {
        console.error("Auth check failed:", error);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, [pathname]); // Re-check when route changes

  return (
    <header className="bg-blue-600 text-white p-4 shadow-md">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <h1 className="font-bold text-xl">Customer Portal</h1>
        {!loading && isAuthenticated && (
          <nav className="flex gap-4">
            <a href="/bookings" className="hover:underline">
              Bookings
            </a>
            <a href="/logout" className="hover:underline">
              Logout
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}