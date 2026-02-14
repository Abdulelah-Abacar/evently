"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Clock,
  DollarSign,
  Info,
  CheckCircle,
  User,
  AlertCircle,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Event } from "@/lib/events-context";
import type { User as UserType } from "@/lib/events-context";

interface EventModalProps {
  event: Event | null;
  isOpen: boolean;
  onClose: () => void;
  user?: UserType | null;
  isBooked?: boolean;
  isBooking?: boolean;
  onBook?: (event: Event) => Promise<void>;
  onLoginRedirect?: () => void;
}

export function EventModal({
  event,
  isOpen,
  onClose,
  user,
  isBooked = false,
  isBooking = false,
  onBook,
  onLoginRedirect,
}: EventModalProps) {
  const { toast } = useToast();

  if (!event) return null;

  const formatDate = (dateStr: string) => {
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

  const formatTime = (dateStr: string) => {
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

  const handleBook = async () => {
    if (!onBook) return;

    try {
      await onBook(event);
      toast({
        title: "تم الحجز بنجاح",
        description: `تم حجز "${event.title}"`,
      });
      onClose();
    } catch (err: any) {
      toast({
        title: "فشل الحجز",
        description: err.message || "حدث خطأ أثناء محاولة الحجز",
        variant: "destructive",
      });
    }
  };

  const handleClose = () => {
    if (!isBooking) {
      onClose();
    }
  };

  const formattedDate = formatDate(event.date);
  const formattedTime = formatTime(event.date);
  const creatorName = event.creator?.username || "مستخدم غير معروف";

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg bg-card border-border/50">
        <DialogHeader>
          <div className="h-2 w-full bg-linear-to-l from-primary to-accent rounded-full mb-4" />
          <DialogTitle className="text-2xl font-bold text-foreground text-right">
            حجز المناسبة
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <h3 className="text-xl font-semibold text-foreground">
            {event.title}
          </h3>

          {/* Creator information */}
          <div className="flex items-center gap-2 rounded-lg bg-secondary/30 p-3">
            <User className="h-4 w-4 text-muted-foreground" />
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">المنظم</p>
              <p className="font-medium text-foreground">{creatorName}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">التاريخ</p>
                <p className="font-medium text-foreground">{formattedDate}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
              <Clock className="h-5 w-5 text-accent" />
              <div>
                <p className="text-xs text-muted-foreground">الوقت</p>
                <p className="font-medium text-foreground">{formattedTime}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-lg bg-primary/10 p-4">
            <DollarSign className="h-6 w-6 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">السعر</p>
              <p className="text-2xl font-bold text-primary">
                {event.price === 0 ? "مجاناً" : `${event.price} ريال`}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Info className="h-4 w-4" />
              <span className="text-sm">التفاصيل</span>
            </div>
            <p className="text-foreground leading-relaxed">
              {event.description}
            </p>
          </div>

          {/* Warning if trying to book own event */}
          {user && event.creator._id === user.userId && !isBooked && (
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-yellow-700 text-sm font-medium mb-1">
                    تنبيه
                  </p>
                  <p className="text-yellow-600/80 text-xs">
                    هذه المناسبة من تنظيمك. لا يمكنك حجز المناسبات التي تنظمها.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            variant="outline"
            onClick={handleClose}
            className="flex-1 bg-transparent"
            disabled={isBooking}
          >
            إغلاق
          </Button>

          {user ? (
            isBooked ? (
              <Button
                disabled
                className="flex-1 bg-green-500/20 text-green-600 cursor-not-allowed"
              >
                <CheckCircle className="h-4 w-4 ml-2" />
                تم الحجز
              </Button>
            ) : event.creator._id === user.userId ? (
              <Button
                disabled
                className="flex-1 bg-muted text-muted-foreground cursor-not-allowed"
              >
                منظم المناسبة
              </Button>
            ) : (
              <Button
                onClick={handleBook}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                disabled={isBooking}
              >
                {isBooking ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent mr-2" />
                    جاري الحجز...
                  </>
                ) : (
                  "احجز الآن"
                )}
              </Button>
            )
          ) : (
            <Button
              onClick={onLoginRedirect}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={isBooking}
            >
              سجل دخول للحجز
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
