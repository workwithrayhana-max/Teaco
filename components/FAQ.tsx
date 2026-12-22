"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/lib/config";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: readonly FAQItem[] = [
  {
    question: "What is Fico Tea?",
    answer:
      "Fico Tea is a traditional Samovar black tea powder brand designed for businesses and everyday tea service across food service and retail channels.",
  },
  {
    question: "What type of tea does Fico Tea offer?",
    answer:
      "Fico Tea offers Black Tea Powder – Traditional Blend, prepared as a Samovar tea powder suited for rich, traditional tea preparation.",
  },
  {
    question: "Is Fico Tea suitable for tea shops and cafeterias?",
    answer:
      "Yes. Fico Tea is presented for tea shops and cafeterias looking for a traditional Samovar black tea blend for daily customer service.",
  },
  {
    question: "Can restaurants and hotels enquire about bulk supply?",
    answer:
      "Yes. Restaurants, hotels, and hospitality food service businesses are welcome to contact our team on WhatsApp to discuss bulk and wholesale supply requirements.",
  },
  {
    question: "Does Fico Tea accept supermarket and grocery business enquiries?",
    answer:
      "Yes. Supermarkets, grocery stores, and retail distributors can connect with us directly on WhatsApp to discuss stocking Fico Tea.",
  },
  {
    question: "How can I enquire about wholesale pricing?",
    answer:
      "You can enquire about wholesale pricing directly through our WhatsApp enquiry buttons anywhere on this website, and our team will assist you with details.",
  },
  {
    question: "Can UAE businesses contact Fico Tea?",
    answer:
      "Yes. We welcome business and wholesale enquiries from businesses across both the United Arab Emirates (UAE) and Kerala, India via WhatsApp.",
  },
] as const;

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const whatsappHref = getWhatsAppUrl(WHATSAPP_MESSAGES.general);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="bg-[#F8F0E5] py-18 sm:py-24 lg:py-28 text-[#29201E]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#741F24]">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="mt-4 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-[#481619] sm:text-4xl">
            Business &amp; Product Enquiries
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#29201E]/75">
            Have a specific question about pricing or supply?{" "}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#741F24] underline decoration-[#D9A34A] underline-offset-4 hover:text-[#481619]"
            >
              Message us on WhatsApp
            </a>
            .
          </p>
        </div>

        <div className="mt-12 space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[#741F24]/12 bg-[#FFFDF9] transition-colors duration-200 hover:border-[#741F24]/25"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#FFFDF9]"
                  >
                    <span className="font-serif text-lg font-semibold text-[#481619]">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#741F24]/15 bg-[#F8F0E5] text-[#741F24] transition-transform duration-300 ${
                        isOpen ? "rotate-180 bg-[#741F24] text-[#FFFDF9]" : ""
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-[#741F24]/8 px-6 pb-5 pt-4 text-sm leading-relaxed text-[#29201E]/85 sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
