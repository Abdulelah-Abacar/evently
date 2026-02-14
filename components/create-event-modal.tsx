"use client";

import type React from "react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, CalendarIcon, Clock, AlertCircle } from "lucide-react";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface CreateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (event: {
    title: string;
    price: number;
    date: string;
    time: string;
    description: string;
  }) => Promise<void>; // Changed to return Promise
  loading?: boolean; // Added loading prop
}

export function CreateEventModal({
  isOpen,
  onClose,
  onCreate,
  loading,
}: CreateEventModalProps) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [date, setDate] = useState<Date>();
  const [hour, setHour] = useState("");
  const [minute, setMinute] = useState("");
  const [description, setDescription] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    // Validation
    if (!title.trim()) {
      setLocalError("الرجاء إدخال عنوان المناسبة");
      return;
    }

    if (!date) {
      setLocalError("الرجاء اختيار التاريخ");
      return;
    }

    if (!hour || !minute) {
      setLocalError("الرجاء اختيار الوقت");
      return;
    }

    if (!description.trim()) {
      setLocalError("الرجاء إدخال تفاصيل المناسبة");
      return;
    }

    const priceValue = Number.parseFloat(price);
    if (isNaN(priceValue) || priceValue < 0) {
      setLocalError("الرجاء إدخال سعر صحيح");
      return;
    }

    try {
      const time = `${hour}:${minute}`;
      const dateStr = format(date, "yyyy-MM-dd");

      await onCreate({
        title: title.trim(),
        price: priceValue,
        date: dateStr,
        time,
        description: description.trim(),
      });

      toast({
        title: "تم إنشاء المناسبة",
        description: `تم إضافة "${title}" بنجاح`,
      });

      // Reset form only on success
      setTitle("");
      setPrice("");
      setDate(undefined);
      setHour("");
      setMinute("");
      setDescription("");
      onClose();
    } catch (err: any) {
      // Error is handled by parent component, we just don't reset form
      console.error("Failed to create event:", err);
    }
  };

  const hours = Array.from({ length: 24 }, (_, i) =>
    i.toString().padStart(2, "0")
  );
  const minutes = Array.from({ length: 12 }, (_, i) =>
    (i * 5).toString().padStart(2, "0")
  );

  const handleClose = () => {
    if (!loading) {
      setLocalError(null);
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg bg-card border-border/50">
        <DialogHeader>
          <div className="h-2 w-full bg-linear-to-l from-primary to-accent rounded-full mb-4" />
          <DialogTitle className="text-2xl font-bold text-foreground text-right flex items-center gap-2 justify-end">
            إضافة مناسبة
            <Plus className="h-6 w-6 text-primary" />
          </DialogTitle>
        </DialogHeader>

        {/* Error display */}
        {localError && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 mb-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-destructive shrink-0" />
              <p className="text-destructive text-sm">{localError}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 py-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-foreground text-right block">
              العنوان
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (localError) setLocalError(null);
              }}
              className="bg-secondary/50 border-border/50 text-foreground text-right"
              placeholder="أدخل عنوان المناسبة"
              required
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="price" className="text-foreground text-right block">
              السعر (ريال)
            </Label>
            <Input
              id="price"
              type="number"
              value={price}
              onChange={(e) => {
                setPrice(e.target.value);
                if (localError) setLocalError(null);
              }}
              className="bg-secondary/50 border-border/50 text-foreground text-right"
              placeholder="0"
              min="0"
              step="0.01"
              required
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label className="text-foreground text-right block">التاريخ</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-between bg-secondary/50 border-border/50 text-foreground",
                    !date && "text-muted-foreground"
                  )}
                  disabled={loading}
                >
                  {date ? format(date, "PPP", { locale: ar }) : "اختر التاريخ"}
                  <CalendarIcon className="h-4 w-4 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(date) => {
                    setDate(date);
                    if (localError) setLocalError(null);
                  }}
                  disabled={(date) => date < new Date() || loading}
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            <Label className="text-foreground text-right block">الوقت</Label>
            <div className="flex gap-3 items-center">
              <div className="flex-1">
                <Select
                  value={hour}
                  onValueChange={(value) => {
                    setHour(value);
                    if (localError) setLocalError(null);
                  }}
                  disabled={loading}
                >
                  <SelectTrigger className="bg-secondary/50 border-border/50">
                    <SelectValue placeholder="الساعة" />
                  </SelectTrigger>
                  <SelectContent>
                    {hours.map((h) => (
                      <SelectItem key={h} value={h}>
                        {h}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Clock className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1">
                <Select
                  value={minute}
                  onValueChange={(value) => {
                    setMinute(value);
                    if (localError) setLocalError(null);
                  }}
                  disabled={loading}
                >
                  <SelectTrigger className="bg-secondary/50 border-border/50">
                    <SelectValue placeholder="الدقيقة" />
                  </SelectTrigger>
                  <SelectContent>
                    {minutes.map((m) => (
                      <SelectItem key={m} value={m}>
                        {m}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="description"
              className="text-foreground text-right block"
            >
              التفاصيل
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (localError) setLocalError(null);
              }}
              className="bg-secondary/50 border-border/50 text-foreground text-right min-h-[100px]"
              placeholder="أدخل تفاصيل المناسبة"
              required
              disabled={loading}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="flex-1 bg-transparent"
              disabled={loading}
            >
              إغلاق
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={!date || !hour || !minute || loading}
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent mr-2" />
                  جاري الإنشاء...
                </>
              ) : (
                "تأكيد"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
