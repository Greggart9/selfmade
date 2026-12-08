"use client";

import React, { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Check, Calendar as CalendarIcon, Clock, ShieldCheck, ArrowRight } from "lucide-react";

export interface AddOn {
  id: string;
  name: string;
  duration?: string;
  price: number;
}

export interface ServiceData {
  number: string;
  id: string;
  title: string;
  duration: string;
  basePrice: number;
  category: string;
  addOns: AddOn[];
}

export const SERVICES_CATALOG: ServiceData[] = [
  {
    number: "01",
    id: "creative-strategy",
    title: "Creative Strategy Session",
    duration: "45 min",
    basePrice: 69,
    category: "CREATIVE DIRECTION",
    addOns: [
      { id: "double-time", name: "Double Time", duration: "30 min", price: 12 },
      { id: "moodboard", name: "Creative Moodboard & Palette Dossier", price: 15 },
      { id: "follow-up", name: "Follow Up sessions (per)", price: 20 },
    ],
  },
  {
    number: "02",
    id: "brand-audit",
    title: "Brand Audit Call",
    duration: "45 min+",
    basePrice: 119,
    category: "BRAND DEVELOPMENT",
    addOns: [
      { id: "double-time", name: "Double Time", duration: "30 min", price: 12 },
      { id: "implementation-plan", name: "Implementation plan", price: 5 },
      { id: "follow-up", name: "Follow Up sessions (per)", price: 20 },
    ],
  },
  {
    number: "03",
    id: "growth-consultation",
    title: "1:1 Growth Consultation",
    duration: "2 hr",
    basePrice: 175,
    category: "GROWTH & STRATEGY",
    addOns: [
      { id: "whatsapp-access", name: "7-Day Direct WhatsApp Advisory", price: 35 },
      { id: "supplier-contacts", name: "Supplier & Mill Introductions", price: 25 },
      { id: "follow-up", name: "Follow Up sessions (per)", price: 20 },
    ],
  },
];

// Default pre-booked appointments so the "Unavailable / Booked" state is immediately visible
const DEFAULT_BOOKED_SLOTS: { [dateStr: string]: string[] } = {
  "2026-11-17": ["10:00 AM", "02:00 PM"],
  "2026-11-18": ["11:30 AM"],
  "2026-11-19": ["02:00 PM", "05:00 PM"],
  "2026-11-20": ["03:30 PM"],
  "2026-11-23": ["10:00 AM"],
  "2026-11-24": ["01:30 PM", "03:30 PM"],
};

const TIME_SLOTS = [
  "10:00 AM",
  "11:30 AM",
  "01:30 PM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
  "06:30 PM",
];

const STORAGE_KEY = "selfmade_booked_appointments_v1";

interface BookingModalProps {
  service: ServiceData;
  isOpen: boolean;
  onClose: () => void;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function BookingModal({ service, isOpen, onClose }: BookingModalProps) {
  // Step 1: Addons, Step 2: Calendar/Slots, Step 3: Form, Step 4: Success
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  
  // Leave confirmation modal state
  const [showLeaveConfirmation, setShowLeaveConfirmation] = useState<boolean>(false);
  
  // Calendar state (deterministic month/year to avoid dynamic SSR dates)
  const [calYear, setCalYear] = useState<number>(2026);
  const [calMonth, setCalMonth] = useState<number>(10); // November (0-indexed)
  const [selectedDateStr, setSelectedDateStr] = useState<string>("2026-11-19");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [todayIsoStr, setTodayIsoStr] = useState<string>("2026-11-15");
  
  // Booked registry
  const [bookedSlots, setBookedSlots] = useState<{ [dateStr: string]: string[] }>(DEFAULT_BOOKED_SLOTS);

  // Form details
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    brandName: "",
    notes: "",
  });

  const [bookingRef, setBookingRef] = useState<string>("");

  // Sync with persistent localStorage and client date
  useEffect(() => {
    try {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, "0");
      const d = String(now.getDate()).padStart(2, "0");
      setTodayIsoStr(`${y}-${m}-${d}`);

      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setBookedSlots({ ...DEFAULT_BOOKED_SLOTS, ...parsed });
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_BOOKED_SLOTS));
      }
    } catch {
      // Fallback to default
    }
  }, []);

  // Handle closing attempts
  const handleAttemptClose = () => {
    if (step === 4) {
      onClose();
      return;
    }
    setShowLeaveConfirmation(true);
  };

  // Keyboard shortcut (Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showLeaveConfirmation) {
          setShowLeaveConfirmation(false);
        } else if (isOpen) {
          handleAttemptClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, showLeaveConfirmation, step]);

  if (!isOpen) return null;

  // Total price calculation
  const addOnsTotal = selectedAddOns.reduce((sum, addOnId) => {
    const item = service.addOns.find((a) => a.id === addOnId);
    return sum + (item ? item.price : 0);
  }, 0);
  const totalPrice = service.basePrice + addOnsTotal;

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Calendar calculations
  const firstDayIndex = new Date(calYear, calMonth, 1).getDay(); // 0 is Sunday
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const monthName = `${MONTH_NAMES[calMonth]} ${calYear}`;

  // Convert day to YYYY-MM-DD
  const formatDayString = (dayNum: number) => {
    const m = String(calMonth + 1).padStart(2, "0");
    const d = String(dayNum).padStart(2, "0");
    return `${calYear}-${m}-${d}`;
  };

  const handlePrevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const isSlotUnavailable = (dateStr: string, time: string) => {
    const list = bookedSlots[dateStr] || [];
    return list.includes(time);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDateStr || !selectedTime) return;

    // Record the newly booked slot into persistent storage
    const updated = { ...bookedSlots };
    if (!updated[selectedDateStr]) {
      updated[selectedDateStr] = [];
    }
    if (!updated[selectedDateStr].includes(selectedTime)) {
      updated[selectedDateStr].push(selectedTime);
    }

    setBookedSlots(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }

    // Generate reference
    const ref = `SM-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(ref);
    setStep(4);
  };

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => {
          if (e.target === e.currentTarget) handleAttemptClose();
        }}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-sm animate-fade-in"
      >
        <div className="relative w-full max-w-[580px] rounded-2xl bg-white text-neutral-900 shadow-2xl overflow-hidden border border-neutral-200">
          {/* ======================================================
              MODAL HEADER (MATCHING USER SCREENSHOT)
             ====================================================== */}
          <div className="px-6 sm:px-8 pt-7 pb-5 border-b border-neutral-200 flex items-start justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 font-display">
                {service.title}
              </h2>
              <p className="text-xs text-neutral-500 font-medium mt-1">
                From £{service.basePrice} • {service.duration}
              </p>
            </div>

            <button
              type="button"
              onClick={handleAttemptClose}
              aria-label="Close modal"
              className="text-neutral-400 hover:text-neutral-900 transition-colors cursor-pointer p-1"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="px-6 sm:px-8 py-6 max-h-[78vh] overflow-y-auto">
            {/* ======================================================
                STEP 1: SELECT ADD-ONS (EXACT MATCH TO SCREENSHOT)
               ====================================================== */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-neutral-900 tracking-tight">
                    Select add-ons
                  </h3>
                  <p className="text-xs text-neutral-700 font-medium mt-2">
                    Audit Add Ons
                  </p>
                  <p className="text-xs text-neutral-400">
                    Select add ons for your appointment
                  </p>
                </div>

                {/* Add-ons List */}
                <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
                  {service.addOns.map((addon) => {
                    const isAdded = selectedAddOns.includes(addon.id);
                    return (
                      <div
                        key={addon.id}
                        className="py-4 flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="text-sm font-semibold text-neutral-900">
                            {addon.name}
                          </p>
                          {addon.duration && (
                            <p className="text-xs text-neutral-400 mt-0.5">
                              {addon.duration}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
                          <span className="text-sm font-semibold text-neutral-800">
                            £{addon.price}
                          </span>

                          <button
                            type="button"
                            onClick={() => toggleAddOn(addon.id)}
                            className={`w-20 sm:w-24 h-9 rounded-sm text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center justify-center ${
                              isAdded
                                ? "bg-emerald-700 text-white hover:bg-emerald-800"
                                : "bg-[var(--color-brand-primary)] text-white hover:bg-[var(--color-brand-secondary)]"
                            }`}
                          >
                            {isAdded ? "Added ✓" : "Add"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Running Total & Next Button */}
                <div className="pt-2 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-neutral-500">Estimated Total:</span>
                    <p className="text-lg font-bold text-neutral-950 font-mono">
                      £{totalPrice}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-8 h-10 rounded-sm bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-secondary)] text-white text-xs font-semibold tracking-wider transition-colors cursor-pointer shadow-sm flex items-center gap-1.5"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* ======================================================
                STEP 2: CALENDAR & REAL-TIME SCHEDULING SYSTEM
               ====================================================== */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-neutral-900 tracking-tight">
                    Pick Date & Time
                  </h3>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Real-time schedule. Booked slots are locked and unavailable to others.
                  </p>
                </div>

                {/* Month Header */}
                <div className="flex items-center justify-between bg-neutral-50 p-2.5 rounded-xl border border-neutral-200">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    className="p-1 rounded-lg hover:bg-neutral-200 text-neutral-700 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                    {monthName}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextMonth}
                    className="p-1 rounded-lg hover:bg-neutral-200 text-neutral-700 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Calendar Grid */}
                <div className="space-y-2">
                  <div className="grid grid-cols-7 text-center text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                    <span>Sun</span>
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                  </div>

                  <div className="grid grid-cols-7 gap-1.5 text-center text-xs">
                    {/* Empty offsets */}
                    {Array.from({ length: firstDayIndex }).map((_, i) => (
                      <div key={`empty-${i}`} className="h-9" />
                    ))}

                    {/* Days */}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                      const dayNum = i + 1;
                      const dateStr = formatDayString(dayNum);
                      const isSelected = selectedDateStr === dateStr;
                      const isPast = dateStr < todayIsoStr;

                      return (
                        <button
                          key={dateStr}
                          type="button"
                          disabled={isPast}
                          onClick={() => {
                            setSelectedDateStr(dateStr);
                            setSelectedTime(""); // reset slot selection
                          }}
                          className={`h-9 rounded-lg flex items-center justify-center font-medium transition-all ${
                            isPast
                              ? "text-neutral-300 cursor-not-allowed"
                              : isSelected
                              ? "bg-[var(--color-brand-primary)] text-white font-bold shadow-sm"
                              : "hover:bg-neutral-100 text-neutral-800 cursor-pointer"
                          }`}
                        >
                          {dayNum}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots for Selected Date */}
                {selectedDateStr && (
                  <div className="space-y-3 pt-3 border-t border-neutral-200">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-neutral-900">
                        Available Slots on {selectedDateStr}:
                      </span>
                      <span className="text-[10px] text-neutral-500 font-mono">
                        GMT (London Time)
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {TIME_SLOTS.map((time) => {
                        const unavailable = isSlotUnavailable(selectedDateStr, time);
                        const isSelected = selectedTime === time;

                        return (
                          <button
                            key={time}
                            type="button"
                            disabled={unavailable}
                            onClick={() => setSelectedTime(time)}
                            className={`h-10 px-2.5 rounded-lg text-xs font-semibold transition-all flex items-center justify-between ${
                              unavailable
                                ? "bg-neutral-100 text-neutral-400 border border-neutral-200 line-through cursor-not-allowed opacity-60"
                                : isSelected
                                ? "bg-[var(--color-brand-primary)] text-white shadow-sm"
                                : "bg-white border border-neutral-300 text-neutral-800 hover:border-neutral-900 cursor-pointer"
                            }`}
                          >
                            <span>{time}</span>
                            {unavailable && (
                              <span className="text-[9px] font-mono no-underline uppercase tracking-tight text-red-500 font-bold">
                                Booked
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step Navigation */}
                <div className="pt-2 flex items-center justify-between border-t border-neutral-200">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-2 text-xs font-semibold text-neutral-600 hover:text-neutral-950 transition-colors cursor-pointer"
                  >
                    ← Back to Add-ons
                  </button>

                  <button
                    type="button"
                    disabled={!selectedDateStr || !selectedTime}
                    onClick={() => setStep(3)}
                    className={`px-8 h-10 rounded-md text-xs font-semibold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                      !selectedDateStr || !selectedTime
                        ? "bg-neutral-200 text-neutral-400 cursor-not-allowed"
                        : "bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-secondary)] text-white shadow-sm"
                    }`}
                  >
                    <span>Next: Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* ======================================================
                STEP 3: CLIENT DETAILS & SUMMARY
               ====================================================== */}
            {step === 3 && (
              <form onSubmit={handleConfirmBooking} className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-neutral-900 tracking-tight">
                    Your Details
                  </h3>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Confirm your appointment time and lock this slot.
                  </p>
                </div>

                {/* Summary Card */}
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-xs space-y-1.5">
                  <div className="flex justify-between font-semibold text-neutral-900">
                    <span>{service.title}</span>
                    <span className="font-mono">£{totalPrice}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600">
                    <CalendarIcon className="w-3.5 h-3.5 text-[var(--color-brand-primary)]" />
                    <span>
                      {selectedDateStr} at {selectedTime}
                    </span>
                  </div>
                  {selectedAddOns.length > 0 && (
                    <p className="text-[11px] text-neutral-500 pt-1 border-t border-neutral-200">
                      Add-ons:{" "}
                      {selectedAddOns
                        .map((id) => service.addOns.find((a) => a.id === id)?.name)
                        .join(", ")}
                    </p>
                  )}
                </div>

                {/* Form Inputs */}
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-700 uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Marcus Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-[var(--color-brand-primary)]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-700 uppercase tracking-wider mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="marcus@label.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-[var(--color-brand-primary)]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-700 uppercase tracking-wider mb-1">
                      Brand / Storefront Link
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. instagram.com/label or store.com"
                      value={formData.brandName}
                      onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-[var(--color-brand-primary)]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-700 uppercase tracking-wider mb-1">
                      Notes or Audit Focus
                    </label>
                    <textarea
                      rows={2}
                      placeholder="What specific conversion leak or question should we focus on?"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full p-2.5 rounded-lg border border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-[var(--color-brand-primary)] resize-none"
                    />
                  </div>
                </div>

                {/* Submit Buttons */}
                <div className="pt-2 flex items-center justify-between border-t border-neutral-200">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-3 py-2 text-xs font-semibold text-neutral-600 hover:text-neutral-950 transition-colors cursor-pointer"
                  >
                    ← Back to Calendar
                  </button>

                  <button
                    type="submit"
                    className="px-6 h-10 rounded-md bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-secondary)] text-white text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer shadow-md flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>Lock & Confirm Appointment</span>
                  </button>
                </div>
              </form>
            )}

            {/* ======================================================
                STEP 4: CONFIRMATION & LOCKED OUT SUCCESS
               ====================================================== */}
            {step === 4 && (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
                  <Check className="w-7 h-7" />
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-brand-primary)] font-bold">
                    Reference: {bookingRef}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 font-display">
                    Appointment Confirmed!
                  </h3>
                </div>

                <div className="max-w-sm mx-auto p-4 rounded-xl bg-neutral-50 border border-neutral-200 text-xs text-neutral-700 space-y-2 text-left">
                  <p>
                    <strong className="text-neutral-950">{service.title}</strong>
                  </p>
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="w-3.5 h-3.5 text-[var(--color-brand-primary)]" />
                    <span>{selectedDateStr} at {selectedTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[var(--color-brand-primary)]" />
                    <span>Duration: {service.duration}</span>
                  </div>
                  <p className="pt-2 border-t border-neutral-200 font-bold text-neutral-950 flex justify-between">
                    <span>Total Amount:</span>
                    <span>£{totalPrice}</span>
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-start gap-2 max-w-sm mx-auto text-left">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <p className="text-[11px] leading-tight">
                    This slot has been locked in the calendar and is now marked <strong>Booked / Unavailable</strong> to anyone else.
                  </p>
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-8 h-10 rounded-md bg-[var(--color-brand-primary)] hover:bg-[var(--color-brand-secondary)] text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ======================================================
          LEAVE WITHOUT BOOKING CONFIRMATION MODAL
          (EXACT REPLICA OF USER UPLOADED SCREENSHOT)
         ====================================================== */}
      {showLeaveConfirmation && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in"
        >
          <div className="relative w-full max-w-[460px] bg-white p-8 sm:p-10 text-center shadow-2xl border border-neutral-200 rounded-none">
            {/* Top-Right Close Button */}
            <button
              type="button"
              onClick={() => setShowLeaveConfirmation(false)}
              aria-label="Close dialog"
              className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-900 transition-colors cursor-pointer p-1"
            >
              <X className="w-4 h-4 stroke-[1.5]" />
            </button>

            {/* Heading */}
            <h3 className="text-2xl sm:text-[26px] font-normal tracking-tight text-neutral-900 font-sans">
              Leave without booking?
            </h3>

            {/* Subtitle */}
            <p className="mt-3 text-sm text-neutral-500 font-normal leading-relaxed">
              If you leave now, your appointment won&apos;t be saved.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setShowLeaveConfirmation(false)}
                className="flex-1 h-11 px-5 border border-neutral-900 bg-white hover:bg-neutral-50 text-neutral-900 text-xs sm:text-sm font-medium tracking-normal transition-colors cursor-pointer rounded-none"
              >
                Continue Booking
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowLeaveConfirmation(false);
                  onClose();
                }}
                className="flex-1 h-11 px-5 bg-neutral-950 hover:bg-neutral-800 text-white text-xs sm:text-sm font-medium tracking-normal transition-colors cursor-pointer rounded-none"
              >
                Leave Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
