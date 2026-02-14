"use client";

import type React from "react";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, Lock, ArrowLeft } from "lucide-react";

interface AuthFormProps {
  mode: "login" | "register";
  onSubmit: (data: { email: string; password: string; name?: string }) => void;
  onModeSwitch: () => void;
}

export function AuthForm({ mode, onSubmit, onModeSwitch }: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ email, password, name: mode === "register" ? name : undefined });
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-border/50 bg-card shadow-2xl shadow-primary/5">
        <CardHeader className="space-y-4">
          <div className="h-2 w-full bg-linear-to-l from-primary to-accent rounded-full" />
          <CardTitle className="text-2xl font-bold text-center text-foreground">
            {mode === "login" ? "تسجيل الدخول" : "إنشاء حساب"}
          </CardTitle>
          <p className="text-center text-muted-foreground">
            {mode === "login"
              ? "مرحباً بك مجدداً! سجل دخولك للمتابعة"
              : "انضم إلينا واكتشف أفضل المناسبات"}
          </p>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === "register" && (
              <div className="space-y-2">
                <Label
                  htmlFor="name"
                  className="text-foreground text-right block"
                >
                  اسم المستخدم
                </Label>
                <div className="relative">
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-secondary/50 border-border/50 text-foreground text-right pr-10"
                    placeholder="أدخل اسمك"
                    required
                  />
                  <User className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
              </div>
            )}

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
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-secondary/50 border-border/50 text-foreground text-right pr-10"
                  placeholder="example@email.com"
                  required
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
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-secondary/50 border-border/50 text-foreground text-right pr-10"
                  placeholder="••••••••"
                  required
                />
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium h-11"
            >
              {mode === "login" ? "تسجيل الدخول" : "إنشاء حساب"}
            </Button>

            <Button
              type="button"
              variant="ghost"
              onClick={onModeSwitch}
              className="w-full text-muted-foreground hover:text-foreground"
            >
              {mode === "login"
                ? "ليس لديك حساب؟ أنشئ حساباً جديداً"
                : "لديك حساب؟ سجل دخولك"}
              <ArrowLeft className="mr-2 h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
