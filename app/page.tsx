"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useEvents } from "@/lib/events-context";
import { Navbar } from "@/components/navbar";
import { EventCard } from "@/components/event-card";
import { EventModal } from "@/components/event-modal";
import { CreateEventModal } from "@/components/create-event-modal";
import { Button } from "@/components/ui/button";
import { Plus, Sparkles, Calendar, AlertCircle, RefreshCw } from "lucide-react";
import type { Event } from "@/lib/events-context";

export default function Home() {
  const router = useRouter();
  const {
    user,
    events,
    loading,
    error,
    clearError,
    fetchEvents,
    createEvent,
    bookEvent,
    isEventBooked,
  } = useEvents();

  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [bookingEventId, setBookingEventId] = useState<string | null>(null);
  const [creatingEvent, setCreatingEvent] = useState(false);

  // Fetch events on mount
  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      setRefreshing(true);
      clearError();
      await fetchEvents();
    } catch (err) {
      console.error("Failed to load events:", err);
    } finally {
      setRefreshing(false);
    }
  };

  const handleViewDetails = (event: Event) => {
    setSelectedEvent(event);
    setIsEventModalOpen(true);
  };

  const handleBookEvent = async (event: Event) => {
    if (!user) {
      setIsEventModalOpen(false);
      router.push("/login");
      return;
    }

    try {
      setBookingEventId(event._id);
      await bookEvent(event._id);
      setIsEventModalOpen(false);
    } catch (err) {
      console.error("Failed to book event:", err);
    } finally {
      setBookingEventId(null);
    }
  };

  const handleCreateEvent = async (eventData: {
    title: string;
    price: number;
    date: string;
    time: string;
    description: string;
  }) => {
    try {
      setCreatingEvent(true);

      // Combine date and time into ISO string
      const dateTime = new Date(`${eventData.date}T${eventData.time}`);

      await createEvent({
        title: eventData.title,
        description: eventData.description,
        price: eventData.price,
        date: dateTime.toISOString(),
      });

      setIsCreateModalOpen(false);
    } catch (err) {
      console.error("Failed to create event:", err);
    } finally {
      setCreatingEvent(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section - only show when logged in */}
        {user && (
          <section className="mb-12">
            <div className="rounded-2xl bg-linear-to-l from-primary/10 via-accent/5 to-transparent border border-border/50 p-8 text-center">
              <Sparkles className="h-10 w-10 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-foreground mb-2">
                شارك مناسباتك الخاصة!
              </h2>
              <p className="text-muted-foreground mb-6">
                أنشئ مناسبة جديدة واجعل الآخرين يشاركونك
              </p>
              <Button
                onClick={() => setIsCreateModalOpen(true)}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                disabled={creatingEvent || loading}
              >
                {creatingEvent ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent mr-2" />
                    جاري الإنشاء...
                  </>
                ) : (
                  <>
                    <Plus className="h-5 w-5 ml-2" />
                    إنشاء مناسبة
                  </>
                )}
              </Button>
            </div>
          </section>
        )}

        {/* Error display */}
        {error && (
          <div className="mb-6 bg-destructive/10 border border-destructive/20 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-destructive mt-0.5 shrink-0" />
              <div className="flex-1">
                <p className="text-destructive font-medium mb-1">
                  خطأ في تحميل المناسبات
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

        {/* Events Section */}
        <section>
          <div className="flex items-center justify-between gap-3 mb-8">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-foreground">
                  المناسبات من حولك!
                </h2>
                <p className="text-muted-foreground">
                  اكتشف واحجز أفضل المناسبات
                </p>
              </div>
            </div>

            <Button
              onClick={loadEvents}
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
                  <RefreshCw className="h-4 w-4" />
                  تحديث
                </>
              )}
            </Button>
          </div>

          {loading && !refreshing ? (
            <div className="text-center py-16">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
              <p className="text-muted-foreground">جاري تحميل المناسبات...</p>
            </div>
          ) : events.length === 0 ? (
            <div className="text-center py-16 bg-card rounded-2xl border border-border/50">
              <Calendar className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
              <p className="text-muted-foreground text-lg mb-2">
                لا توجد مناسبات حالياً
              </p>
              <p className="text-muted-foreground/70 text-sm mb-6">
                {user
                  ? "كن أول من ينشئ مناسبة!"
                  : "سجل الدخول لإنشاء مناسبة جديدة"}
              </p>
              {user ? (
                <Button
                  onClick={() => setIsCreateModalOpen(true)}
                  className="bg-primary hover:bg-primary/90"
                >
                  إنشاء أول مناسبة
                </Button>
              ) : (
                <Button
                  onClick={() => router.push("/login")}
                  className="bg-primary hover:bg-primary/90"
                >
                  تسجيل الدخول
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <EventCard
                  key={event._id}
                  event={event}
                  onViewDetails={handleViewDetails}
                  isBooked={isEventBooked(event._id)}
                  isBooking={bookingEventId === event._id}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Modals */}
      <EventModal
        event={selectedEvent}
        isOpen={isEventModalOpen}
        onClose={() => setIsEventModalOpen(false)}
        user={user!}
        isBooked={selectedEvent ? isEventBooked(selectedEvent._id) : false}
        isBooking={selectedEvent ? bookingEventId === selectedEvent._id : false}
        onBook={handleBookEvent}
        onLoginRedirect={() => {
          setIsEventModalOpen(false);
          router.push("/login");
        }}
      />

      <CreateEventModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={handleCreateEvent}
        loading={creatingEvent}
      />
    </div>
  );
}
