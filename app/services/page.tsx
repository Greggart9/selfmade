"use client";

import React, { useState } from "react";
import { Clock, Calendar, CheckCircle2, ArrowRight } from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  duration: string;
  price: number;
  description: string;
  deliverables: string[];
}

const SERVICES: ServiceItem[] = [
  {
    id: "creative-strategy",
    title: "Creative Strategy Session",
    duration: "45 Minutes",
    price: 69.00,
    description: "A focused, intensive advisory session to refine your brand narrative, capsule theme, and cultural positioning.",
    deliverables: [
      "Review of current brand identity & aesthetic direction",
      "Narrative & drop concept refinement",
      "Immediate actionable feedback document"
    ]
  },
  {
    id: "brand-audit",
    title: "Brand Audit & E-Commerce Review",
    duration: "45 Minutes",
    price: 119.00,
    description: "Deep dive inspection into your direct-to-consumer store, customer buying journey, conversion leaks, and marketing funnel.",
    deliverables: [
      "Full digital storefront UX/UI critique",
      "Checkout friction & cart abandonment analysis",
      "Roadmap to increase average order value (AOV)"
    ]
  },
  {
    id: "growth-consultation",
    title: "1:1 Strategic Growth Consultation",
    duration: "2 Hours",
    price: 175.00,
    description: "An extensive, private masterclass with Jalil Bancey covering manufacturing, pricing models, scarcity drop mechanics, and retail scaling.",
    deliverables: [
      "Full supply chain & limited release framework",
      "VIP loyalty retention system setup",
      "Post-call recording & strategic implementation sheet"
    ]
  }
];

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    brandName: "",
    preferredDate: "",
    notes: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-neutral-200 bg-neutral-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">
            Advisory & Mentorship
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black">
            1:1 Consultations with Jalil Bancey
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 max-w-2xl leading-relaxed">
            Direct executive advisory for founders, fashion entrepreneurs, and creative directors looking to build high-scarcity, culturally rooted consumer brands.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between p-8 border border-neutral-200 bg-white hover:border-black transition-all group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-black" />
                    <span>{service.duration}</span>
                  </div>
                  <span className="font-semibold text-black uppercase tracking-wider text-[10px] bg-neutral-100 px-2 py-0.5">
                    Confirmed Slot
                  </span>
                </div>

                <h2 className="text-lg font-bold uppercase tracking-tight text-black">
                  {service.title}
                </h2>

                <div className="text-2xl font-black text-black">
                  £{service.price.toFixed(2)}
                </div>

                <p className="text-xs text-neutral-600 leading-relaxed">
                  {service.description}
                </p>

                <div className="pt-4 border-t border-neutral-100 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">
                    What’s Included:
                  </span>
                  {service.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-neutral-700">
                      <span className="text-black font-bold">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => {
                    setSelectedService(service);
                    setBookingSubmitted(false);
                  }}
                  className="w-full bg-black text-white hover:bg-neutral-800 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Select & Book</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Booking Form Modal / Intake Drawer */}
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <div className="bg-white max-w-lg w-full p-8 shadow-2xl border border-neutral-200 space-y-6 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-start pb-4 border-b border-neutral-100">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                    Booking Request
                  </span>
                  <h3 className="text-lg font-black uppercase text-black">
                    {selectedService.title}
                  </h3>
                  <p className="text-xs text-neutral-600 mt-1">
                    {selectedService.duration} • £{selectedService.price.toFixed(2)}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedService(null)}
                  className="text-neutral-400 hover:text-black text-lg font-bold"
                >
                  ✕
                </button>
              </div>

              {bookingSubmitted ? (
                <div className="text-center py-8 space-y-3">
                  <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />
                  <h4 className="text-base font-bold uppercase text-black">
                    Booking Inquiry Received
                  </h4>
                  <p className="text-xs text-neutral-600 max-w-sm mx-auto">
                    Thank you, {formData.name}. Jalil Bancey’s office will review your request and send calendar invitations and invoice to <span className="text-black font-medium">{formData.email}</span> within 24 hours.
                  </p>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="mt-4 px-6 py-2.5 bg-black text-white text-xs font-semibold uppercase tracking-wider"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="font-semibold uppercase tracking-wider text-black block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full border border-neutral-300 p-3 focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="font-semibold uppercase tracking-wider text-black block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your.email@example.com"
                      className="w-full border border-neutral-300 p-3 focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="font-semibold uppercase tracking-wider text-black block mb-1">
                      Brand / Project Name
                    </label>
                    <input
                      type="text"
                      value={formData.brandName}
                      onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                      placeholder="Name of your brand or company"
                      className="w-full border border-neutral-300 p-3 focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="font-semibold uppercase tracking-wider text-black block mb-1">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full border border-neutral-300 p-3 focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="font-semibold uppercase tracking-wider text-black block mb-1">
                      What are your core objectives for this call?
                    </label>
                    <textarea
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Briefly describe what you'd like to achieve..."
                      className="w-full border border-neutral-300 p-3 focus:outline-none focus:border-black"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-black text-white py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Confirm Booking Request</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
