"use client"

import * as React from "react"
import { CheckIcon } from "@radix-ui/react-icons"
import { cn } from "@/lib/utils"

type PlanLevel = "basic" | "professional" | "executive" | "custom"

interface PricingPlan {
  name: string
  level: PlanLevel
  subtitle: string
  price: string
  currency: string
  features: string[]
  popular?: boolean
  isCustom?: boolean
}

const plans: PricingPlan[] = [
  {
    name: "Basic Starter",
    level: "basic",
    subtitle: "Perfect for entry-level professionals",
    price: "999",
    currency: "৳",
    features: [
      "1 Professional Resume/CV",
      "ATS or Non-ATS format",
      "Standard templates",
      "PDF & Word formats",
      "3 days delivery",
      "1 revision round",
    ],
  },
  {
    name: "Professional",
    level: "professional",
    subtitle: "Best for mid-career professionals",
    price: "1,999",
    currency: "৳",
    features: [
      "ATS + Non-ATS versions",
      "Premium templates",
      "Custom cover letter",
      "All file formats",
      "2 days delivery",
      "2 revision rounds",
      "30-min consultation",
    ],
    popular: true,
  },
  {
    name: "Executive Elite",
    level: "executive",
    subtitle: "Premium for senior professionals",
    price: "3,999",
    currency: "৳",
    features: [
      "Multiple design versions",
      "LinkedIn optimization",
      "2 industry versions",
      "24-hour delivery",
      "Unlimited revisions (14 days)",
      "1-hour consultation",
      "90-day free updates",
    ],
  },
  {
    name: "Something Different?",
    level: "custom",
    subtitle: "Customized solutions for unique needs",
    price: "Custom",
    currency: "৳",
    features: [
      "Fully tailored package",
      "Your specific requirements",
      "Custom design consultation",
      "Flexible delivery timeline",
      "Unlimited revisions",
      "Dedicated support",
      "Personal account manager",
    ],
    isCustom: true,
  },
]

export function PricingSection() {
  const [selectedPlan, setSelectedPlan] = React.useState<PlanLevel>("professional")

  return (
    <section id="packages" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-figtree text-[40px] font-normal leading-tight mb-4">Choose Your Perfect Package</h2>
          <p className="font-figtree text-lg text-muted-foreground max-w-2xl mx-auto">
            Select the plan that works best for your career goals. All packages include professional design and ATS
            optimization.
          </p>
        </div>

        {/* Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {plans.map((plan) => (
            <button
              key={plan.name}
              type="button"
              onClick={() => setSelectedPlan(plan.level)}
              className={cn(
                "relative p-6 rounded-2xl text-left transition-all border-2 flex flex-col h-full",
                selectedPlan === plan.level
                  ? "border-[#156d95] bg-[#156d95]/5"
                  : "border-border hover:border-[#156d95]/50",
              )}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#156d95] text-white px-4 py-1 rounded-full text-sm font-figtree">
                  Most Popular
                </span>
              )}
              <div className="mb-4">
                <h3 className="font-figtree text-xl font-medium mb-1">{plan.name}</h3>
                <p className="font-figtree text-sm text-muted-foreground">{plan.subtitle}</p>
              </div>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="font-figtree text-lg text-muted-foreground">{plan.currency}</span>
                <span className="font-figtree text-3xl font-medium">{plan.price}</span>
              </div>

              {/* Features List */}
              <ul className="space-y-3 mb-6 flex-grow">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-[#156d95]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckIcon className="w-3 h-3 text-[#156d95]" />
                    </div>
                    <span className="font-figtree text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <div
                className={cn(
                  "w-full py-3 px-6 rounded-full font-figtree text-base transition-all text-center mt-auto",
                  selectedPlan === plan.level ? "bg-[#156d95] text-white" : "bg-secondary text-foreground",
                )}
              >
                {plan.isCustom ? "Get in Touch" : selectedPlan === plan.level ? "Selected" : "Choose Package"}
              </div>
            </button>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-12 text-center">
          <button className="bg-[#156d95] text-white px-[18px] py-[15px] rounded-full font-figtree text-lg hover:rounded-2xl transition-all">
            Get started with {plans.find((p) => p.level === selectedPlan)?.name}
          </button>
        </div>
      </div>
    </section>
  )
}
