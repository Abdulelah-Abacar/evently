"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEvents } from "@/lib/events-context";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Calendar, User, LogOut, AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";

export function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { user, logout, loading } = useEvents();
  const [mounted, setMounted] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await logout();
      setShowLogoutConfirm(false);
    } catch (err) {
      console.error("Failed to logout:", err);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const userDisplayName = user?.username || "مستخدم";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Calendar className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold bg-linear-to-l from-primary to-accent bg-clip-text text-transparent">
            Evently
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-2">
          <Link href="/">
            <Button
              variant={pathname === "/" ? "secondary" : "ghost"}
              className="text-muted-foreground hover:text-foreground"
              disabled={loading}
            >
              المناسبات
            </Button>
          </Link>

          {user && (
            <Link href="/bookings">
              <Button
                variant={pathname === "/bookings" ? "secondary" : "ghost"}
                className="text-muted-foreground hover:text-foreground"
                disabled={loading}
              >
                حجوزاتي
              </Button>
            </Link>
          )}

          {/* Theme Toggle - only render after mount to avoid hydration issues */}
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="text-muted-foreground hover:text-foreground"
              disabled={loading || isLoggingOut}
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
              <span className="sr-only">تبديل الوضع</span>
            </Button>
          )}

          {user ? (
            <>
              <div className="flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium truncate max-w-[120px]">
                  {userDisplayName}
                </span>
              </div>

              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowLogoutConfirm(true)}
                  className="text-muted-foreground hover:text-destructive"
                  disabled={isLoggingOut || loading}
                >
                  {isLoggingOut ? (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  ) : (
                    <LogOut className="h-5 w-5" />
                  )}
                </Button>

                {/* Logout confirmation dialog */}
                {showLogoutConfirm && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() =>
                        !isLoggingOut && setShowLogoutConfirm(false)
                      }
                    />
                    <div className="absolute top-full left-0 mt-2 z-50 w-64 bg-card border border-border/50 rounded-lg shadow-lg p-4">
                      <div className="flex items-start gap-3 mb-4">
                        <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-foreground mb-1">
                            تأكيد تسجيل الخروج
                          </p>
                          <p className="text-sm text-muted-foreground">
                            هل أنت متأكد من رغبتك في تسجيل الخروج؟
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowLogoutConfirm(false)}
                          className="flex-1"
                          disabled={isLoggingOut}
                        >
                          إلغاء
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={handleLogout}
                          className="flex-1"
                          disabled={isLoggingOut}
                        >
                          {isLoggingOut ? (
                            <>
                              <span className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent mr-2" />
                              جاري...
                            </>
                          ) : (
                            "تسجيل الخروج"
                          )}
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </>
          ) : (
            <Link href="/login">
              <Button
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                disabled={loading}
              >
                تسجيل دخول
              </Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
