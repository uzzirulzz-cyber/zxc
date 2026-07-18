"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Eye, EyeOff, ArrowRight, ShieldCheck, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogoMark } from "@/components/site/logo";

const ADMIN_PASSWORD = "Monday123";

export function AdminLogin({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
        try {
          sessionStorage.setItem("dripagain_admin_auth", "true");
        } catch {}
        onSuccess();
      } else {
        setError("Incorrect password. Please try again.");
      }
      setLoading(false);
    }, 400);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-mesh-dark relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-[0.03] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-royal/20 blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 h-96 w-96 rounded-full bg-emerald-accent/15 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md"
      >
        <div className="bg-card rounded-3xl shadow-premium-lg overflow-hidden border border-border">
          {/* Header band */}
          <div className="bg-gradient-to-br from-foreground to-foreground/90 p-8 text-center text-white relative overflow-hidden">
            <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-royal/30 blur-3xl" />
            <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-emerald-accent/20 blur-3xl" />
            <div className="relative">
              <div className="inline-flex items-center justify-center mb-4">
                <LogoMark size={56} />
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[10px] font-semibold uppercase tracking-widest mb-3">
                <ShieldCheck className="h-3 w-3" /> Admin Access
              </div>
              <h1 className="font-heading font-bold text-2xl">Drip Again Admin</h1>
              <p className="text-sm text-white/60 mt-1">
                Enter your password to access the control center
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password" className="text-xs font-medium">
                Admin Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPwd ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  autoFocus
                  className="h-12 pl-10 pr-10 rounded-xl text-base"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPwd ? "Hide password" : "Show password"}
                >
                  {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 text-sm"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </motion.div>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full h-12 rounded-xl shadow-glow-royal font-medium"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Verifying…
                </>
              ) : (
                <>
                  Enter Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>

            <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-muted/50 border border-border">
              <ShieldCheck className="h-4 w-4 text-emerald-accent shrink-0" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                Authorized personnel only. All access is logged and monitored.
                Session expires when you close the browser.
              </p>
            </div>

            <a
              href="/storefront"
              className="block text-center text-xs text-muted-foreground hover:text-foreground hover:underline pt-2"
            >
              ← Back to storefront
            </a>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
