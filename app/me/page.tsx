"use client";

import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api-client";
import Link from "next/link";

type MeUser = {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

export default function MePage() {
  const [user, setUser] = useState<MeUser | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const u = await apiClient.getMe();
        if (!mounted) return;
        setUser(u);
      } catch (e: any) {
        if (!mounted) return;
        setError("Not authenticated");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <div>Loading user…</div>;

  if (error || !user) {
    return (
      <div className="max-w-xl mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-2">Account</h1>
        <p className="mb-4">You are not signed in.</p>
        <Link href="/login" className="text-blue-600 underline">
          Go to login
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Your Profile</h1>
      <div className="space-y-2">
        <div>
          <span className="font-medium">ID:</span> {user.id}
        </div>
        {user.name && (
          <div>
            <span className="font-medium">Name:</span> {user.name}
          </div>
        )}
        {user.email && (
          <div>
            <span className="font-medium">Email:</span> {user.email}
          </div>
        )}
        {user.image && (
          <div className="flex items-center gap-3">
            <span className="font-medium">Avatar:</span>
            <img src={user.image} alt="avatar" className="h-10 w-10 rounded-full" />
          </div>
        )}
      </div>
    </div>
  );
}

