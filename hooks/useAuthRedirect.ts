"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useEvents } from "@/lib/events-context";

/**
 * Redirect authenticated users away from auth pages
 * Use this hook in login/register pages
 */
export function useAuthRedirect() {
  const { user } = useEvents();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push("/"); // Redirect to home if already logged in
    }
  }, [user, router]);

  return { user };
}

/**
 * Protect routes that require authentication
 * Use this hook in protected pages
 */
export function useRequireAuth() {
  const { user } = useEvents();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/login"); // Redirect to login if not authenticated
    }
  }, [user, router]);

  return { user };
}
