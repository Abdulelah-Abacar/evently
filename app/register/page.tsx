"use client";

import type React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEvents } from "@/lib/events-context";
import { Navbar } from "@/components/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, Lock, ArrowLeft, UserPlus } from "lucide-react";
import { useAuthRedirect } from "@/hooks/useAuthRedirect";

export default function RegisterPage() {
  useAuthRedirect();
  const router = useRouter();
  const { register, loading, error, clearError } = useEvents();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setLocalError(null);

    // Validation
    if (!username || !email || !password || !confirmPassword) {
      setLocalError("الرجاء ملء جميع الحقول");
      return;
    }

    if (password !== confirmPassword) {
      setLocalError("كلمات المرور غير متطابقة");
      return;
    }

    if (password.length < 6) {
      setLocalError("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }

    try {
      await register(username, email, password);
      router.push("/");
    } catch (err: any) {
      console.error("Registration failed:", err);
      // Error is already set in context, no need to set it here
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-border/50 bg-card shadow-2xl shadow-primary/5">
          <CardHeader className="space-y-4">
            <div className="flex justify-center">
              <div className="h-14 w-14 rounded-2xl bg-linear-to-br from-accent to-primary flex items-center justify-center">
                <UserPlus className="h-7 w-7 text-white" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-center text-foreground">
              إنشاء حساب
            </CardTitle>
            <p className="text-center text-muted-foreground">
              انضم إلينا واكتشف أفضل المناسبات
            </p>

            {/* Display error messages */}
            {(error || localError) && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                <p className="text-destructive text-sm text-center">
                  {error || localError}
                </p>
              </div>
            )}
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label
                  htmlFor="username"
                  className="text-foreground text-right block"
                >
                  اسم المستخدم
                </Label>
                <div className="relative">
                  <Input
                    id="username"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (localError) setLocalError(null);
                      clearError();
                    }}
                    className="bg-secondary/50 border-border/50 text-foreground text-right pr-10 h-11"
                    placeholder="أدخل اسم المستخدم"
                    required
                    disabled={loading}
                  />
                  <User className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-foreground text-right block"
                >
                  البريد الإلكتروني
                </Label>
                <div className="relative">
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (localError) setLocalError(null);
                      clearError();
                    }}
                    className="bg-secondary/50 border-border/50 text-foreground text-right pr-10 h-11"
                    placeholder="example@email.com"
                    required
                    disabled={loading}
                  />
                  <Mail className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className="text-foreground text-right block"
                >
                  كلمة المرور
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (localError) setLocalError(null);
                      clearError();
                    }}
                    className="bg-secondary/50 border-border/50 text-foreground text-right pr-10 h-11"
                    placeholder="•••••••• (6 أحرف على الأقل)"
                    required
                    disabled={loading}
                  />
                  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="confirmPassword"
                  className="text-foreground text-right block"
                >
                  تأكيد كلمة المرور
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (localError) setLocalError(null);
                      clearError();
                    }}
                    className="bg-secondary/50 border-border/50 text-foreground text-right pr-10 h-11"
                    placeholder="••••••••"
                    required
                    disabled={loading}
                  />
                  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium h-11"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent mr-2" />
                    جاري إنشاء الحساب...
                  </>
                ) : (
                  "إنشاء حساب"
                )}
              </Button>

              <Link href="/login">
                <Button
                  type="button"
                  variant="ghost"
                  className="w-full text-muted-foreground hover:text-foreground"
                  disabled={loading}
                >
                  لديك حساب؟ سجل دخولك
                  <ArrowLeft className="mr-2 h-4 w-4" />
                </Button>
              </Link>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
