"use client";

import { useRouter } from "next/navigation";
import { useEvents } from "@/lib/events-context";
import { Navbar } from "@/components/navbar";
import { BookingCard } from "@/components/booking-card";
import { Button } from "@/components/ui/button";
import { Ticket, Calendar, AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useRequireAuth } from "@/hooks/useAuthRedirect";

export default function BookingsPage() {
  const router = useRouter();
  const {
    user,
    bookings,
    cancelBooking,
    fetchBookings,
    loading,
    error,
    clearError,
  } = useEvents();

  const [refreshing, setRefreshing] = useState(false);

  // Redirect if not logged in
  useRequireAuth();

  // Fetch bookings on mount and when user changes
  useEffect(() => {
    if (user) {
      loadBookings();
    }
  }, [user]);

  const loadBookings = async () => {
    try {
      setRefreshing(true);
      clearError();
      await fetchBookings();
    } catch (err) {
      console.error("Failed to fetch bookings:", err);
    } finally {
      setRefreshing(false);
    }
  };

  const handleCancelBooking = async (bookingId: string) => {
    try {
      await cancelBooking(bookingId);
      // Bookings will be updated in context automatically
    } catch (err) {
      console.error("Failed to cancel booking:", err);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between gap-3 mb-8">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Ticket className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">حجوزاتي</h1>
                <p className="text-muted-foreground">
                  جميع المناسبات التي حجزتها
                </p>
              </div>
            </div>

            <Button
              onClick={loadBookings}
              variant="outline"
              size="sm"
              disabled={loading || refreshing}
              className="gap-2"
            >
              {refreshing ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  جاري التحديث...
                </>
              ) : (
                <>
                  <Calendar className="h-4 w-4" />
                  تحديث
                </>
              )}
            </Button>
          </div>

          {/* Error display */}
          {error && (
            <div className="mb-6 bg-destructive/10 border border-destructive/20 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-destructive mt-0.5 shrink-0" />
                <div className="flex-1">
                  <p className="text-destructive font-medium mb-1">
                    خطأ في تحميل الحجوزات
                  </p>
                  <p className="text-destructive/80 text-sm">{error}</p>
                </div>
                <Button
                  onClick={clearError}
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:text-destructive/80 hover:bg-destructive/10"
                >
                  إغلاق
                </Button>
              </div>
            </div>
          )}

          {loading && !refreshing ? (
            <div className="text-center py-16">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
              <p className="text-muted-foreground">جاري تحميل الحجوزات...</p>
            </div>
          ) : bookings.length === 0 ? (
            <div className="text-center py-16 bg-card rounded-2xl border border-border/50">
              <Calendar className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
              <p className="text-muted-foreground text-lg mb-2">
                لا توجد حجوزات حالياً
              </p>
              <p className="text-muted-foreground/70 text-sm mb-6">
                تصفح المناسبات المتاحة واحجز مكانك الآن
              </p>
              <Button
                onClick={() => router.push("/")}
                className="bg-primary hover:bg-primary/90"
                disabled={loading}
              >
                تصفح المناسبات
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <BookingCard
                  key={booking._id}
                  booking={booking}
                  onCancel={handleCancelBooking}
                  disabled={loading}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
