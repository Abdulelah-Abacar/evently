"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, DollarSign, Ticket } from "lucide-react";
import type { Event } from "@/lib/events-context";

interface EventCardProps {
  event: Event;
  onViewDetails: (event: Event) => void;
  isBooked?: boolean;
  isBooking?: boolean;
}

export function EventCard({
  event,
  onViewDetails,
  isBooked = false,
  isBooking = false,
}: EventCardProps) {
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

  const formattedDate = formatDate(event.date);
  const formattedTime = formatTime(event.date);
  const creatorName = event.creator?.username || "مستخدم";

  return (
    <Card className="group overflow-hidden border-border/50 bg-card hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
      <div className="p-5 pb-0 flex items-center justify-between">
        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
          {event.title}
        </h3>
        <div className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
          <DollarSign className="h-4 w-4" />
          <span>{event.price === 0 ? "مجاناً" : event.price}</span>
        </div>
      </div>

      <CardContent className="p-5">
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-accent" />
            <span>{formattedTime}</span>
          </div>

          {/* Creator information */}
          {event.creator && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground/70">
              <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/30"></span>
              <span>منظم بواسطة: {creatorName}</span>
            </div>
          )}
        </div>

        <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
          {event.description}
        </p>
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <div className="w-full space-y-2">
          {isBooked && (
            <div className="w-full rounded-lg bg-green-500/10 border border-green-500/20 px-4 py-2 text-center">
              <div className="flex items-center justify-center gap-2 text-green-600 text-sm font-medium">
                <Ticket className="h-4 w-4" />
                <span>تم الحجز</span>
              </div>
            </div>
          )}

          <Button
            onClick={() => onViewDetails(event)}
            className={`w-full font-medium ${
              isBooked
                ? "bg-muted hover:bg-muted text-muted-foreground"
                : "bg-primary hover:bg-primary/90 text-primary-foreground"
            }`}
            disabled={isBooking}
          >
            {isBooking ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent mr-2" />
                جاري الحجز...
              </>
            ) : isBooked ? (
              "تم الحجز"
            ) : (
              "عرض التفاصيل"
            )}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
