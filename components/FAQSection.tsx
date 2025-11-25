"use client"

import { useState } from "react"

const PlusIcon = ({ className, strokeWidth = 1.5 }: { className?: string; strokeWidth?: number }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
)

type FAQItem = {
  question: string
  answer: string
}

type FAQSectionProps = {
  title?: string
  faqs?: FAQItem[]
}

const defaultFAQs: FAQItem[] = [
  {
    question: "What is Trivizy and how does it work?",
    answer:
      "Trivizy is a professional CV and resume writing service that transforms your career story into beautifully designed, ATS-optimized documents. Simply choose your package, share your professional background, and our expert team crafts a resume that gets you noticed. We deliver within 24-72 hours depending on your selected package.",
  },
  {
    question: "What is ATS and why does it matter?",
    answer:
      "ATS (Applicant Tracking System) is software used by most companies to scan and filter resumes before they reach human recruiters. Our ATS-optimized resumes are strategically formatted with the right keywords, layout, and structure to pass these automated screenings, ensuring your resume gets seen by hiring managers.",
  },
  {
    question: "How do I get started and what are the pricing options?",
    answer:
      "Getting started is easy: choose your package (Basic Starter at ৳999, Professional at ৳1,999, or Executive Elite at ৳3,999), submit your information, and we'll begin crafting your resume. All packages include professional design, multiple file formats, and revision rounds. Need something custom? Contact us for a tailored solution.",
  },
  {
    question: "What file formats do you provide?",
    answer:
      "We provide your resume in multiple formats including PDF, Microsoft Word (.docx), and editable versions. This ensures you have the right format for any application system or employer requirement. Premium packages also include LinkedIn-optimized versions.",
  },
  {
    question: "How many revisions are included?",
    answer:
      "Revision rounds vary by package: Basic Starter includes 1 revision, Professional includes 2 revisions, and Executive Elite includes unlimited revisions for 14 days. We work with you until you're completely satisfied with the final result.",
  },
]

export const FAQSection = ({ title = "Frequently asked questions", faqs = defaultFAQs }: FAQSectionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="w-full py-24 px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left Column - Title */}
          <div className="lg:col-span-4">
            <h2
              className="text-[40px] leading-tight font-normal text-[#202020] tracking-tight sticky top-24"
              style={{ fontFamily: "var(--font-figtree), Figtree", fontWeight: "400", fontSize: "40px" }}
            >
              {title}
            </h2>
          </div>

          {/* Right Column - FAQ Items */}
          <div className="lg:col-span-8">
            <div className="space-y-0">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-[#e5e5e5] last:border-b-0">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between py-6 text-left group hover:opacity-70 transition-opacity duration-150"
                    aria-expanded={openIndex === index}
                  >
                    <span
                      className="text-lg leading-7 text-[#202020] pr-8"
                      style={{ fontFamily: "var(--font-figtree), Figtree", fontWeight: "400" }}
                    >
                      {faq.question}
                    </span>
                    <div
                      className="flex-shrink-0 transition-transform duration-200"
                      style={{ transform: openIndex === index ? "rotate(45deg)" : "rotate(0deg)" }}
                    >
                      <PlusIcon className="w-6 h-6 text-[#202020]" strokeWidth={1.5} />
                    </div>
                  </button>

                  <div
                    className="overflow-hidden transition-all duration-300"
                    style={{
                      maxHeight: openIndex === index ? "500px" : "0px",
                      opacity: openIndex === index ? 1 : 0,
                    }}
                  >
                    <div className="pb-6 pr-12">
                      <p
                        className="text-lg leading-6 text-[#666666]"
                        style={{ fontFamily: "var(--font-figtree), Figtree" }}
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
