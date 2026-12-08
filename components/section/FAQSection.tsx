
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { LiquidCarveButton } from "@/components/ui/LiquidCarveButton";

type FaqCategory = "General" | "Shipping & Orders";

type FaqItem = {
  q: string;
  a: string;
};

const faqCategories: FaqCategory[] = [
  "General",
  "Shipping & Orders",
];

const faqs: FaqItem[] = [
  {
    q: "What is Selfmade?",
    a: "Selfmade is more than a clothing brand. It's a mindset built around individuality, self-expression, and becoming. We create streetwear for those who aren't afraid to stand out and define their own path.",
  },
  {
    q: "Are your collections limited?",
    a: "Yes. Our releases are intentionally limited to keep each collection exclusive. Once a drop sells out, there's no guarantee it will return. If you see something you love, don't sleep on it.",
  },
  {
    q: "How do I find my size?",
    a: "Each product comes with its own sizing information to help you find the right fit. We recommend checking the size guide on the product page before placing your order.",
  },
  {
    q: "Will sold-out items be restocked?",
    a: "Our collections are released in limited quantities, so sold-out pieces may not be restocked. Follow us on social media to stay updated on upcoming releases.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Available payment methods are displayed during checkout. You can review your options before completing your purchase.",
  },
  {
    q: "Where do you ship?",
    a: "Shipping destinations depend on the options available at checkout. Enter your delivery address to see whether we currently deliver to your location.",
  },
  {
    q: "How long will my order take to arrive?",
    a: "Delivery times vary depending on your location and selected shipping method. Your estimated delivery information will be provided during checkout.",
  },
  {
    q: "How can I track my order?",
    a: "Once your order has been dispatched, you'll receive an update with tracking information where available. Use the provided details to follow your delivery.",
  },
  {
    q: "Can I change or cancel my order?",
    a: "If you need to make changes to your order, contact our support team as soon as possible. Changes may not be possible once your order has been processed or dispatched.",
  },
  {
    q: "Can I return or exchange an item?",
    a: "Returns and exchanges are subject to our current returns policy and the condition of the item. Please contact our team for assistance before sending anything back.",
  },
];

export function FAQSection() {
  const [activeCategory, setActiveCategory] =
    useState<FaqCategory>("General");

  const [openQuestion, setOpenQuestion] =
    useState<string | null>(null);

  const currentFaqs = faqs.filter((faq) =>
    activeCategory === "General"
      ? [
          "What is Selfmade?",
          "Are your collections limited?",
          "How do I find my size?",
          "Will sold-out items be restocked?",
          "What payment methods do you accept?",
        ].includes(faq.q)
      : [
          "Where do you ship?",
          "How long will my order take to arrive?",
          "How can I track my order?",
          "Can I change or cancel my order?",
          "Can I return or exchange an item?",
        ].includes(faq.q)
  );

  const handleCategoryChange = (category: FaqCategory) => {
    setActiveCategory(category);
    setOpenQuestion(null);
  };

  return (
    <section
      id="faq"
      className="relative bg-white py-20 md:py-28 lg:py-32 border-t border-neutral-200 text-neutral-950"
    >
      <div className="mx-auto max-w-[760px] px-4 sm:px-6">

        {/* Heading */}
        <div className="mb-8 text-center md:mb-10">
          <span className="mb-3 inline-flex font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--color-brand-primary)] font-bold">
            FAQs
          </span>

          <h2 className="font-display text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl md:text-6xl">
            Got <span className="text-[var(--color-brand-primary)]">Questions?</span>
          </h2>

          <p className="mt-3 text-sm text-neutral-600 sm:text-base">
            Everything you need to know before you make it yours.
          </p>
        </div>

        {/* FAQ Container */}
        <div className="overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50/80 p-4 shadow-sm sm:p-6 md:p-7">

          {/* Category Navigation */}
          <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
            {faqCategories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`relative rounded-full px-4 py-2 font-mono text-[11px] font-semibold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-neutral-950 text-white shadow-xs"
                      : "border border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400 hover:text-neutral-950"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Questions */}
          <div className="space-y-2.5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-2.5"
              >
                {currentFaqs.map((faq, index) => {
                  const isOpen = openQuestion === faq.q;

                  return (
                    <motion.div
                      key={faq.q}
                      variants={{
                        hidden: {
                          opacity: 0,
                          y: -12,
                        },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: {
                            duration: 0.3,
                            delay: index * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        },
                        exit: {
                          opacity: 0,
                          y: 8,
                          transition: {
                            duration: 0.12,
                          },
                        },
                      }}
                      className="overflow-hidden rounded-lg border border-neutral-200 bg-white transition-colors duration-300 hover:border-neutral-350 shadow-2xs"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenQuestion(isOpen ? null : faq.q)
                        }
                        aria-expanded={isOpen}
                        className="group flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5 cursor-pointer"
                      >
                        <span
                          className={`text-xs leading-relaxed transition-colors sm:text-sm ${
                            isOpen
                              ? "font-bold text-[var(--color-brand-primary)]"
                              : "font-semibold text-neutral-900"
                          }`}
                        >
                          {faq.q}
                        </span>

                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                            isOpen
                              ? "bg-neutral-950 text-white"
                              : "bg-neutral-100 text-neutral-600 group-hover:bg-[var(--color-brand-primary)]/10 group-hover:text-[var(--color-brand-primary)]"
                          }`}
                        >
                          {isOpen ? (
                            <Minus size={13} />
                          ) : (
                            <Plus size={13} />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{
                              height: 0,
                              opacity: 0,
                            }}
                            animate={{
                              height: "auto",
                              opacity: 1,
                            }}
                            exit={{
                              height: 0,
                              opacity: 0,
                            }}
                            transition={{
                              duration: 0.25,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          >
                            <div className="border-t border-neutral-100 px-4 pb-5 pt-3 sm:px-5">
                              <p className="max-w-[600px] text-xs leading-[1.9] text-neutral-600 sm:text-sm">
                                {faq.a}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Contact Section */}
          <div className="mt-5 flex flex-col items-center justify-between gap-4 rounded-lg border border-neutral-200 bg-white p-4 sm:flex-row sm:p-5">
            <div>
              <p className="text-sm font-bold text-neutral-900">
                Still curious?
              </p>
              <p className="mt-0.5 text-xs text-neutral-500">
                Can't find what you're looking for? Talk to us.
              </p>
            </div>

            <LiquidCarveButton
              href="/contact"
              className="bg-neutral-950 text-white border border-neutral-950 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider shadow-xs"
              hoverClassName="bg-[var(--color-brand-primary)] text-white"
            >
              Get in touch
              <ArrowUpRight size={14} />
            </LiquidCarveButton>
          </div>

        </div>

        {/* Bottom Label */}
        <p className="mt-5 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-400">
          Selfmade — Made with intention.
        </p>
      </div>
    </section>
  );
}

export const FAQ = FAQSection;
export default FAQSection;
