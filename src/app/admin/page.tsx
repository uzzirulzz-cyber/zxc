"use client";

import { useState, useEffect } from "react";
import { AdminLogin } from "@/components/admin/admin-login";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Read once; do not call setState again after this initial sync.
    let ok = false;
    try {
      ok = sessionStorage.getItem("dripagain_admin_auth") === "true";
    } catch {}
    // Batch both updates into a single microtask to avoid cascading renders.
    Promise.resolve().then(() => {
      setAuthed(ok);
      setReady(true);
    });
  }, []);

  const handleLogout = () => {
    try {
      sessionStorage.removeItem("dripagain_admin_auth");
    } catch {}
    setAuthed(false);
  };

  if (!ready) {
    return (
      <div className="min-h-screen grid place-items-center bg-background">
        <div className="h-8 w-8 rounded-full border-2 border-foreground/20 border-t-foreground animate-spin" />
      </div>
    );
  }

  if (!authed) {
    return <AdminLogin onSuccess={() => setAuthed(true)} />;
  }

  return <AdminDashboard onLogout={handleLogout} />;
}
