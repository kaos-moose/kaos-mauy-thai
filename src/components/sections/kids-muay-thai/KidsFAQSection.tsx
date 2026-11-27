"use client";

import { useState } from "react";

// Draft copy — needs the user's content sign-off before publishing.
const faqs = [
  {
    q: "Does my teen need prior experience?",
    a: "No. Most students start with zero martial arts experience. Classes are built for complete beginners and taught step by step.",
  },
  {
    q: "What equipment does my teen need?",
    a: "Just athletic clothing to start. We'll let you know about any gloves or gear to bring before their first class.",
  },
  {
    q: "How long are classes?",
    a: "Class length will be confirmed closer to launch and shared here and in your confirmation email.",
  },
  {
    q: "What should we expect after submitting the interest form?",
    a: "A member of our team will follow up with you directly by phone or email with program and open-house details.",
  },
  {
    q: "Can parents stay and watch class?",
    a: "Yes. Parents are welcome to stay and watch from our designated viewing area.",
  },
  {
    q: "How are 13-year-olds placed into classes?",
    a: "13-year-olds are placed into Teen classes based on individual readiness, not age alone — our coaches evaluate each student to make sure they're in the right class.",
  },
  {
    q: "What happens when my teen turns 16?",
    a: "Students transition into our adult classes at age 16, continuing their training without any break in progress.",
  },
];

export default function KidsFAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-neutral-900 py-24 px-4">
      <div className="max-w-2xl mx-auto">
        <h2
          className="text-4xl md:text-5xl text-white uppercase text-center mb-14"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Parent Questions
        </h2>

        <div className="divide-y divide-white/10">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left py-6 flex items-center justify-between gap-4 text-white hover:text-red-400 transition-colors"
              >
                <span className="font-bold text-lg">{faq.q}</span>
                <span className="text-red-600 text-2xl font-light flex-shrink-0 leading-none">
                  {open === i ? "−" : "+"}
                </span>
              </button>
              {open === i && (
                <p className="pb-6 text-neutral-400 leading-relaxed">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
