'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is the schedule for the workshop?',
    answer:
      'The workshop runs for 4 weeks with 3 live sessions per week (Monday, Wednesday, Friday), each lasting 1.5 hours. Sessions are held in the evening from 5:00 PM to 6:30 PM IST to accommodate school schedules.',
  },
  {
    question: 'Does my child need prior coding experience?',
    answer:
      "Not at all! The workshop is designed for complete beginners. We start from the very basics and gradually build up to more advanced concepts. All your child needs is curiosity and enthusiasm!",
  },
  {
    question: 'What materials or equipment are required?',
    answer:
      "A laptop or desktop computer with a stable internet connection is all that's needed. All software tools, robotics simulators, and learning materials will be provided free of charge.",
  },
  {
    question: 'Will there be a certificate upon completion?',
    answer:
      'Yes! Every participant who successfully completes the workshop will receive a digital Certificate of Completion from Kidrove, along with a portfolio showcasing all their projects.',
  },
  {
    question: 'What is the refund/cancellation policy?',
    answer:
      'Full refund is available if cancelled 7+ days before the start date. 50% refund for cancellations within 3–7 days. No refunds for cancellations less than 3 days before the workshop begins.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 md:py-28 relative">
      {/* Decorative blob */}
      <div className="blob-teal absolute top-20 -right-20 w-72 h-72 rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-workshop-teal font-semibold uppercase tracking-widest text-sm mb-3">
            Got Questions?
          </p>
          <h2 className="section-title text-3xl md:text-4xl lg:text-5xl mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-workshop-text-light max-w-xl mx-auto text-base md:text-lg">
            Find answers to common questions about the workshop
          </p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl mb-4 shadow-sm border border-gray-100 overflow-hidden"
            >
              {/* Question */}
              <button
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between p-5 md:p-6 text-left cursor-pointer hover:bg-gray-50/80 transition-colors"
              >
                <span className="font-heading font-semibold text-base md:text-lg text-workshop-text pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-workshop-text-light flex-shrink-0 transition-transform duration-300 ${
                    openIndex === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Answer */}
              <AnimatePresence initial={false}>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-5 md:px-6 pb-5 md:pb-6 text-workshop-text-light leading-relaxed border-t border-gray-100 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
