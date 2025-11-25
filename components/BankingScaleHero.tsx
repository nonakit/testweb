"use client"

import { useEffect, useState } from "react"

const ArrowRightIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
)

type StatItem = {
  value: string
  description: string
}

const stats: StatItem[] = [
  { value: "10K+", description: "Resumes crafted\nsuccessfully" },
  { value: "99%", description: "Client satisfaction\nrate" },
  { value: "24-72h", description: "Fast delivery\noptions" },
  { value: "100%", description: "ATS optimized\nformats" },
]

export const BankingScaleHero = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="w-full overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-8 py-24 pt-16">
        <div className="grid grid-cols-12 gap-5 gap-y-16">
          <div className="col-span-12 md:col-span-6 relative z-10">
            <div
              className="relative h-6 inline-flex items-center font-mono uppercase text-xs mb-12 px-2"
              style={{ fontFamily: "var(--font-geist-mono), 'Geist Mono', ui-monospace, monospace", color: "#146e96" }}
            >
              <div className="flex items-center gap-0.5 overflow-hidden">
                <span className="block whitespace-nowrap overflow-hidden relative z-10 animate-in slide-in-from-left duration-700">
                  Trusted by professionals
                </span>
                <span
                  className="block w-1.5 h-3 ml-0.5 relative z-10 rounded-sm animate-pulse"
                  style={{ backgroundColor: "#146e96" }}
                />
              </div>
            </div>

            <h2
              className="text-[40px] font-normal leading-tight tracking-tight text-[#111A4A] mb-6"
              style={{ fontFamily: "var(--font-figtree), Figtree", fontSize: "40px", fontWeight: "400" }}
            >
              Professional resume services{" "}
              <span className="opacity-40" style={{ fontWeight: "400", fontSize: "40px" }}>
                for career-driven professionals looking to stand out.
              </span>
            </h2>

            <p
              className="text-lg leading-6 text-[#111A4A] opacity-60 mt-0 mb-6"
              style={{ fontFamily: "var(--font-figtree), Figtree" }}
            >
              We create beautifully designed, ATS-optimized resumes and CVs that help you get noticed by recruiters and
              land your dream job.
            </p>

            <button className="relative inline-flex justify-center items-center leading-4 text-center cursor-pointer whitespace-nowrap outline-none font-medium h-9 text-[#232730] bg-white/50 backdrop-blur-sm shadow-[0_1px_1px_0_rgba(255,255,255,0),0_0_0_1px_rgba(87,90,100,0.12)] transition-all duration-200 ease-in-out rounded-lg px-4 mt-5 text-sm group hover:shadow-[0_1px_2px_0_rgba(0,0,0,0.05),0_0_0_1px_rgba(87,90,100,0.18)]">
              <span className="relative z-10 flex items-center gap-1">
                Learn about our services
                <ArrowRightIcon className="w-4 h-4 -mr-1 transition-transform duration-150 group-hover:translate-x-1" />
              </span>
            </button>
          </div>

          <div className="col-span-12 md:col-span-6">
            <div className="relative w-full h-[416px] -ml-[200px]">
              <div className="absolute top-0 left-[302px] w-[680px] h-[416px] pointer-events-none">
                <div className="relative w-full h-full">
                  {/* Simplified decorative bars */}
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1.5 rounded-[3px] animate-in fade-in duration-1000"
                      style={{
                        left: `${i * 32}px`,
                        top: i % 2 === 0 ? `${Math.random() * 150 + 250}px` : `${Math.random() * 100 - 80}px`,
                        height: `${Math.floor(Math.random() * 120) + 88}px`,
                        background:
                          i % 2 === 0
                            ? "linear-gradient(rgb(176, 200, 196) 0%, rgb(176, 200, 196) 10%, rgba(156, 217, 93, 0.1) 40%, rgba(113, 210, 240, 0) 75%)"
                            : "linear-gradient(to top, rgb(176, 200, 196) 0%, rgb(176, 200, 196) 10%, rgba(156, 217, 93, 0.1) 40%, rgba(113, 210, 240, 0) 75%)",
                        animationDelay: `${i * 50}ms`,
                      }}
                    >
                      <div
                        className="absolute -left-[1px] w-2 h-2 bg-[#167E6C] rounded-full"
                        style={{ top: i % 2 === 0 ? "0px" : "auto", bottom: i % 2 === 0 ? "auto" : "0px" }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12">
            <div className="overflow-visible pb-5">
              <div className="grid grid-cols-12 gap-5 relative z-10">
                {stats.map((stat, index) => (
                  <div key={index} className="col-span-6 md:col-span-3">
                    <div
                      className="flex flex-col gap-2 animate-in fade-in slide-in-from-bottom-4 duration-700"
                      style={{ animationDelay: `${index * 200}ms` }}
                    >
                      <span
                        className="text-2xl font-medium leading-[26.4px] tracking-tight"
                        style={{ color: "#146e96" }}
                      >
                        {stat.value}
                      </span>
                      <p className="text-xs leading-[13.2px] text-[#7C7F88] m-0 whitespace-pre-line">
                        {stat.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
