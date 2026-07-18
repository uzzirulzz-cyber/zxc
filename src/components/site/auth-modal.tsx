"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useMarketplace } from "@/lib/store";
import { LogoMark } from "./logo";

export function AuthModal() {
  const { authOpen, authMode, setAuthOpen, setAuthMode } = useMarketplace();
  const [showPwd, setShowPwd] = useState(false);

  return (
    <AnimatePresence>
      {authOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
            onClick={() => setAuthOpen(false)}
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="relative w-full max-w-md bg-card rounded-3xl shadow-premium-lg overflow-hidden"
          >
            <button
              onClick={() => setAuthOpen(false)}
              className="absolute top-4 right-4 z-10 h-9 w-9 rounded-full bg-foreground/5 hover:bg-foreground/10 grid place-items-center transition-colors"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-2">
              <div className="hidden sm:block bg-gradient-to-br from-royal to-emerald-accent p-6 text-white relative overflow-hidden">
                <div className="absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
                <div className="relative h-full flex flex-col">
                  <div className="flex items-center gap-2 mb-6">
                    <LogoMark size={28} />
                    <span className="font-heading font-bold">Drip Again</span>
                  </div>
                  <div className="mt-auto">
                    <h3 className="font-heading font-bold text-xl leading-tight mb-2">
                      {authMode === "login"
                        ? "Welcome back to your closet."
                        : "Join 180K+ stylish members."}
                    </h3>
                    <p className="text-xs text-white/80 leading-relaxed">
                      Save up to 70% on authenticated premium fashion and give
                      pre-loved pieces a second life.
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-xs">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>Buyer protection on every order</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:col-span-1 col-span-2">
                <h2 className="font-heading font-bold text-xl mb-1">
                  {authMode === "login" ? "Sign in" : "Create account"}
                </h2>
                <p className="text-xs text-muted-foreground mb-5">
                  {authMode === "login"
                    ? "Enter your details to access your account."
                    : "Start buying and selling in under 2 minutes."}
                </p>

                {/* Social */}
                <div className="grid grid-cols-1 gap-2 mb-4">
                  <Button variant="outline" className="h-10 rounded-xl text-sm">
                    <GoogleIcon className="h-4 w-4 mr-2" /> Continue with Google
                  </Button>
                  <Button variant="outline" className="h-10 rounded-xl text-sm">
                    <FacebookIcon className="h-4 w-4 mr-2" /> Continue with Facebook
                  </Button>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <Separator className="flex-1" />
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    or
                  </span>
                  <Separator className="flex-1" />
                </div>

                <form
                  className="space-y-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setAuthOpen(false);
                  }}
                >
                  {authMode === "register" && (
                    <div className="space-y-1.5">
                      <Label htmlFor="name" className="text-xs">Full name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="name" placeholder="Alex Carter" className="h-10 pl-9 rounded-xl" />
                      </div>
                    </div>
                  )}
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-xs">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="email" type="email" placeholder="you@example.com" className="h-10 pl-9 rounded-xl" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="pwd" className="text-xs">Password</Label>
                      {authMode === "login" && (
                        <button type="button" className="text-[10px] text-royal hover:underline">
                          Forgot?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="pwd"
                        type={showPwd ? "text" : "password"}
                        placeholder="••••••••"
                        className="h-10 pl-9 pr-9 rounded-xl"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPwd((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <Button type="submit" className="w-full h-10 rounded-xl shadow-glow-royal">
                    {authMode === "login" ? "Sign in" : "Create account"}
                  </Button>
                </form>

                <p className="text-xs text-center text-muted-foreground mt-4">
                  {authMode === "login" ? "New here? " : "Already a member? "}
                  <button
                    onClick={() => setAuthMode(authMode === "login" ? "register" : "login")}
                    className="text-royal font-medium hover:underline"
                  >
                    {authMode === "login" ? "Create account" : "Sign in"}
                  </button>
                </p>

                <p className="text-[10px] text-center text-muted-foreground mt-3 leading-relaxed">
                  By continuing you agree to our Terms & Privacy Policy.
                  We support OTP verification & 2FA.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#1877F2" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}
