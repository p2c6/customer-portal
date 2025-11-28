"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Logout() {
  const router = useRouter();

  useEffect(() => {
    async function doLogout() {
      await fetch("http://localhost:4000/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      // Force a full page reload to clear any cached auth state
      window.location.href = "/login";
    }
    doLogout();
  }, [router]);

  return <p className="text-gray-600">Logging out…</p>;
}