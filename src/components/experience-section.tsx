"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Building2, MapPin, Calendar, CheckCircle2 } from "lucide-react"
import { motion } from "framer-motion"

const experiences = [
  {
    period: "Nov 2024 — Present",
    title: "Founder, Director & Principal AI Architect",
    company: "RimansTech Industries Ltd (London, UK)",
    location: "London, United Kingdom",
    type: "Inc. 24 Nov 2026 • Co. No. 17597995 (Pre-Revenue)",
    description:
      "Founded as an independent AI product studio in Nov 2024 and incorporated as RimansTech Industries Ltd on 24 November 2026 (Companies House No. 17597995, pre-revenue; rimanstech.com). Conceived and shipped 5 proprietary AI systems across neuroimaging research, consumer generative vision, browser agents, and STEM education.",
    achievements: [
      "Architected AlzDetect (alzdetect.live), achieving 98.84% held-out test accuracy (n=6,400; 0.9995 ROC-AUC) on ADNI-based MRI data",
      "Engineered VoiceDress (voicedress.com) with multi-stage diffusion try-on and integrated Stripe subscription functionality",
      "Built Pointly (gopointly.com) Chrome Manifest V3 extension with zero auto-clicks security guarantee",
      "Hosted the inaugural AI Quest London Playtesting & Networking Event (13 Nov 2026, citizenM Tower of London)"
    ],
    technologies: ["AI Systems Architecture", "Vision Transformers", "Next.js 16", "FastAPI", "Stripe API", "Docker"],
  },
  {
    period: "Aug 2025 — Present",
    title: "Workplace Operations",
    company: "Deloitte, London, UK",
    location: "London, United Kingdom",
    type: "Contracted Service Role",
    description:
      "Supporting enterprise smart facilities technology and workplace operations across Deloitte UK's London executive workspaces, including smart wayfinding and automated physical security access management (Cardex/Gallagher).",
    achievements: [
      "Support operations of Deloitte Smart Wayfinding and executive facility navigation systems",
      "Mentored by Barry Evans, Director of Workplace Technology at Deloitte UK, on translating applied AI research into scalable solutions",
      "Coordinate operational workflows and facility systems across high-density client buildings"
    ],
    technologies: ["Smart Workplace Systems", "Cardex / Gallagher", "Enterprise Operations", "Wayfinding"],
  },
  {
    period: "Jan 2024 — May 2024",
    title: "Machine Learning Research Intern (Elite Performance AI)",
    company: "Middlesbrough Football Club (UK)",
    location: "Middlesbrough, UK",
    type: "Sports Data Science & AI",
    description:
      "Engineered machine learning models to classify player performance and predict injury risks from longitudinal physical profiling data. Applied gradient boosting and regularization to identify key physical performance indicators.",
    achievements: [
      "Built predictive gradient-boosted trees for multi-dimensional athlete performance profiling",
      "Identified critical physical recovery indicators, mitigating overfitting in high-variance sports data"
    ],
    technologies: ["Gradient Boosting", "Python / Scikit-Learn", "Feature Engineering", "Sports Analytics"],
  },
  {
    period: "Feb 2018 — Aug 2025",
    title: "Founder & Technical Lead",
    company: "The Legitimate Store (Retail & E-Commerce, Nigeria)",
    location: "Nigeria",
    type: "Digital Commerce Venture",
    description:
      "Founded and engineered an e-commerce platform. Developed 'Lana', an applied machine learning system for demand forecasting and customer purchase recommendation. Built responsive PWA with deterministic state.",
    achievements: [
      "Engineered 'Lana' predictive recommendation engine for personalized consumer basket suggestions",
      "Designed full-stack PWA architecture ensuring offline resilience and sub-second load times"
    ],
    technologies: ["Predictive Analytics", "Recommendation Algorithms", "PWA", "Full-Stack Development"],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 sm:py-32 relative overflow-hidden bg-background border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center mb-16">
          <Badge variant="outline" className="mb-4 text-xs font-mono font-medium border-primary/40 text-primary bg-primary/5">
            Career Timeline
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground mb-4">
            Professional & Founder Leadership
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto">
            Demonstrated track record of directing technology ventures, collaborating with tier-1 enterprise institutions, and translating research into commercial impact.
          </p>
        </div>

        <div className="max-w-6xl mx-auto space-y-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="p-6 sm:p-8 bg-card/60 border-border/60 hover:border-primary/40 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      {exp.title}
                    </h3>
                    <div className="text-sm font-medium text-primary flex items-center gap-1.5 mt-0.5">
                      <Building2 className="h-4 w-4" />
                      {exp.company}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge variant="secondary" className="font-mono text-xs">
                      <Calendar className="h-3 w-3 mr-1 inline" />
                      {exp.period}
                    </Badge>
                    <span className="text-[11px] font-mono text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {exp.description}
                </p>

                <div className="space-y-1.5 mb-5 pt-1">
                  {exp.achievements.map((ach) => (
                    <div key={ach} className="flex items-start gap-2 text-xs text-foreground/90 font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/40">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[11px] font-mono rounded bg-muted/80 text-muted-foreground border border-border/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
