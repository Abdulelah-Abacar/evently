"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, DollarSign, X, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import type { Booking } from "@/lib/events-context";

interface BookingCardProps {
  booking: Booking;
  onCancel: (bookingId: string) => Promise<void>;
  disabled?: boolean;
}

export function BookingCard({
  booking,
  onCancel,
  disabled = false,
}: BookingCardProps) {
  const { toast } = useToast();
  const [isCancelling, setIsCancelling] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const formatDate = (dateStr: number) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("ar-SA", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch (err) {
      return dateStr;
    }
  };

  const formatTime = (dateStr: number) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleTimeString("ar-SA", {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (err) {
      return "00:00";
    }
  };

  const handleCancel = async () => {
    try {
      setIsCancelling(true);
      await onCancel(booking._id);
      toast({
        title: "تم إلغاء الحجز",
        description: `تم إلغاء حجز "${booking.event.title}"`,
      });
      setShowConfirm(false);
    } catch (err: any) {
      toast({
        title: "فشل إلغاء الحجز",
        description: err.message || "حدث خطأ أثناء محاولة إلغاء الحجز",
        variant: "destructive",
      });
    } finally {
      setIsCancelling(false);
    }
  };

  const formattedDate = formatDate(Number(booking.event.date));
  const formattedTime = formatTime(Number(booking.event.date));

  return (
    <Card className="border-border/50 bg-card hover:border-primary/30 transition-all duration-300">
      <CardContent className="p-0">
        <div className="flex items-center gap-4 p-5">
          {/* Color accent */}
          <div className="w-1 h-20 rounded-full bg-linear-to-b from-primary to-accent" />

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-foreground mb-2 truncate">
              {booking.event.title}
            </h3>

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-primary" />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-accent" />
                <span>{formattedTime}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <DollarSign className="h-4 w-4 text-primary" />
                <span className="font-medium text-foreground">
                  {booking.event.price === 0
                    ? "مجاناً"
                    : `${booking.event.price} ريال`}
                </span>
              </div>
            </div>

            {/* Organizer info */}
            {booking.event.creator && (
              <div className="mt-2 text-xs text-muted-foreground/70">
                منظم بواسطة: {booking.event.creator.username}
              </div>
            )}
          </div>

          {/* Cancel button with confirmation */}
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowConfirm(true)}
              className="border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive bg-transparent"
              disabled={disabled || isCancelling}
            >
              {isCancelling ? (
                <>
                  <span className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent mr-1" />
                  جاري...
                </>
              ) : (
                <>
                  <X className="h-4 w-4 ml-1" />
                  إلغاء
                </>
              )}
            </Button>

            {/* Confirmation dialog */}
            {showConfirm && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => !isCancelling && setShowConfirm(false)}
                />
                <div className="absolute top-full left-0 mt-2 z-50 w-64 bg-card border border-border/50 rounded-lg shadow-lg p-4">
                  <div className="flex items-start gap-3 mb-4">
                    <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground mb-1">
                        تأكيد إلغاء الحجز
                      </p>
                      <p className="text-sm text-muted-foreground">
                        هل أنت متأكد من رغبتك في إلغاء هذا الحجز؟
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowConfirm(false)}
                      className="flex-1"
                      disabled={isCancelling}
                    >
                      إلغاء
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={handleCancel}
                      className="flex-1"
                      disabled={isCancelling}
                    >
                      {isCancelling ? (
                        <>
                          <span className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent mr-2" />
                          جاري...
                        </>
                      ) : (
                        "تأكيد الإلغاء"
                      )}
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
