"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What is Accredian?",
    answer: "Accredian is a leading enterprise learning platform that helps organizations cultivate high-performance teams through expert-led training and industry-recognized certifications.",
  },
  {
    question: "How long does it take to implement the platform?",
    answer: "Implementation typically takes 2-4 weeks depending on your organization's size and specific requirements. Our dedicated support team ensures a smooth onboarding process.",
  },
  {
    question: "Can the training be customized for our organization?",
    answer: "Yes, absolutely. We offer fully customized learning paths tailored to your organization's specific needs, goals, and industry requirements.",
  },
  {
    question: "What certifications do you offer?",
    answer: "We offer a wide range of industry-recognized certifications across various domains including technology, management, finance, and healthcare. Our CAT (Certified Assessment Test) is globally recognized.",
  },
  {
    question: "How do you track learning outcomes?",
    answer: "Our platform provides comprehensive analytics and reporting tools that track learner progress, completion rates, assessment scores, and ROI metrics in real-time.",
  },
  {
    question: "Is there a trial period available?",
    answer: "Yes, we offer a free pilot program for organizations to experience our platform before committing. Contact us to learn more about our trial options.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Find answers to common questions about our platform
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
            >
              <button
                className="w-full px-6 py-5 text-left flex items-center justify-between"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
                  openIndex === index ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-500"
                }`}>
                  <svg
                    className={`w-5 h-5 transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-40" : "max-h-0"
                }`}
              >
                <p className="px-6 pb-5 text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}