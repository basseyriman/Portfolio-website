"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, Download, ShieldCheck, ExternalLink, CheckCircle2, Award, BookOpen, Search } from "lucide-react"
import { motion } from "framer-motion"

interface Dossier {
  id: string
  number: string
  criteria: string
  criteriaCategory: "MC" | "OC2" | "OC3"
  title: string
  subtitle: string
  pages: number
  fileSize: string
  pdfUrl: string
  highlights: string[]
}

const dossiers: Dossier[] = [
  {
    id: "01",
    number: "MC_01",
    criteria: "Mandatory Criterion (MC) — National Media Recognition",
    criteriaCategory: "MC",
    title: "National Media Recognition & AI Editorial Interviews",
    subtitle: "Vanguard & The Nation National Dailies",
    pages: 3,
    fileSize: "0.34 MB",
    pdfUrl: "/dossiers/01_MC_National_Media_Recognition_Dossier.pdf",
    highlights: [
      "Full mastheads, bylines & verified digital URLs across Vanguard & The Nation",
      "Editorial interview by Chioma Okoye & national feature on AlzDetect research",
      "Documented readership reach across two leading Nigerian national dailies"
    ]
  },
  {
    id: "02",
    number: "MC_02",
    criteria: "Mandatory Criterion (MC) — UK AI Keynote",
    criteriaCategory: "MC",
    title: "UK AI Speaking Keynote & Technical Panelist",
    subtitle: "Inspiring Diversity 2026 at Soul Mama Stratford, London",
    pages: 3,
    fileSize: "1.18 MB",
    pdfUrl: "/dossiers/02_MC_OC2_UK_AI_Speaking_Engagement_Dossier.pdf",
    highlights: [
      "Official keynote invitation from Black AI UK & Loughborough University London",
      "Live stage presentation of AlzDetect ViT-B/32 architecture & panel on digital healthcare",
      "165 verified Eventbrite attendees & 1,325+ professional impressions documented"
    ]
  },
  {
    id: "03",
    number: "OC3_01",
    criteria: "Optional Criterion 3 (OC3) — Neuro-AI Architecture",
    criteriaCategory: "OC3",
    title: "AlzDetect Explainable ViT-B/32 System Architecture Spec",
    subtitle: "Vision Transformer (ViT-B/32) Research Prototype",
    pages: 3,
    fileSize: "2.12 MB",
    pdfUrl: "/dossiers/03_OC1_OC3_AlzDetect_ViT_System_Architecture_Spec.pdf",
    highlights: [
      "98.84% held-out test accuracy (n=6,400) & 0.9995 ROC-AUC on 41,663-image corpus",
      "12-layer attention rollout visualizations for model interpretability",
      "Independent review by Dr. Ademola Adewara (Principal Medical Officer)"
    ]
  },
  {
    id: "04",
    number: "OC3_02",
    criteria: "Optional Criterion 3 (OC3) — Peer-Reviewed Revision",
    criteriaCategory: "OC3",
    title: "Elsevier Neuroscience Informatics Research Dossier",
    subtitle: "Paper NEURI-D-26-00260R1 (Under Revision Following Peer Review)",
    pages: 3,
    fileSize: "2.78 MB",
    pdfUrl: "/dossiers/04_OC4_OC3_AlzDetect_ViT_Elsevier_Research_Dossier.pdf",
    highlights: [
      "Editorial submission tracking & revised manuscript under peer review",
      "Supervised by Prof. Claudio Angione (Professor of AI, Teesside University)",
      "SHA-256 partition audit (40,384 files) & perturbation faithfulness benchmarks"
    ]
  },
  {
    id: "05",
    number: "OC3_03",
    criteria: "Optional Criterion 3 (OC3) — Simulation Engine",
    criteriaCategory: "OC3",
    title: "AI Quest Machine Learning Simulation Platform",
    subtitle: "Cloud Tabletop Engine & Completed London Playtesting",
    pages: 3,
    fileSize: "2.76 MB",
    pdfUrl: "/dossiers/05_OC1_OC3_AI_Quest_System_Architecture_3Page_Spec.pdf",
    highlights: [
      "7-stage ML pipeline DAG state engine with 240 physical & digital vector cards",
      "Procedural WebAudio DSP synthesizer for iOS silent-switch unlock & zero-scroll cockpit",
      "Completed London playtesting (13 Nov 2026) with LinkedIn recap & 4 YouTube videos"
    ]
  },
  {
    id: "06",
    number: "OC3_04",
    criteria: "Optional Criterion 3 (OC3) — EdTech Platform",
    criteriaCategory: "OC3",
    title: "Young AI Explorers Platform Architecture Spec",
    subtitle: "Multi-Tenant Generative Curriculum Engine",
    pages: 3,
    fileSize: "0.37 MB",
    pdfUrl: "/dossiers/06_OC1_OC3_Young_AI_Explorers_Platform_Architecture_Spec.pdf",
    highlights: [
      "Next.js 16.2 multi-tenant platform with 5-locale internationalization",
      "Vision Vee asynchronous generative curriculum DAG engine with Supabase backend",
      "13-page interactive student workbook integrated with Amazon UK print edition"
    ]
  },
  {
    id: "07",
    number: "OC2_01",
    criteria: "Optional Criterion 2 (OC2) — Published Book & UK Impact",
    criteriaCategory: "OC2",
    title: "Amazon UK Published STEM Book & UK Educational Outreach",
    subtitle: "Young AI Explorers (Amazon ASIN: B0H4KGNW3B)",
    pages: 3,
    fileSize: "1.28 MB",
    pdfUrl: "/dossiers/07_OC2_Young_AI_Explorers_Book_and_UK_Schools_Impact.pdf",
    highlights: [
      "Official Amazon KDP catalog proof, ASIN metadata & 41-page print publication",
      "Grassroots book donation initiative for UK primary school libraries",
      "Structured Story → Lesson → Fact → Quiz AI literacy pedagogy for ages 9–12"
    ]
  },
  {
    id: "08",
    number: "OC3_05",
    criteria: "Optional Criterion 3 (OC3) — Autonomous Products",
    criteriaCategory: "OC3",
    title: "VoiceDress & Pointly Autonomous AI Products Spec",
    subtitle: "Multimodal Generative Styling & Chrome MV3 Navigation",
    pages: 3,
    fileSize: "2.20 MB",
    pdfUrl: "/dossiers/08_OC1_OC3_VoiceDress_and_Pointly_Autonomous_AI_Products_Spec.pdf",
    highlights: [
      "VoiceDress: fal.ai/FASHN diffusion pipeline with integrated Stripe subscription functionality",
      "Pointly: Chrome MV3 extension with DOM MutationObserver & strict Zero Auto-Clicks security",
      "Production cloud deployments at voicedress.com and gopointly.com"
    ]
  },
  {
    id: "09",
    number: "OC2_02",
    criteria: "Optional Criterion 2 (OC2) — Technical Thought Leadership",
    criteriaCategory: "OC2",
    title: "Technical Thought Leadership & Open-Source Engineering",
    subtitle: "Medium Publications (@basseyriman) & GitNexus Contribution",
    pages: 3,
    fileSize: "0.73 MB",
    pdfUrl: "/dossiers/09_OC2_Technical_Thought_Leadership_and_Peer_Education_Dossier.pdf",
    highlights: [
      "3 technical deep-dive articles on Medium (@basseyriman) covering Next.js, PWAs, and React",
      "GitNexus Open-Source Contribution: Authored AbortController streaming cancellation for LangGraph (PR #1615)",
      "22 public repositories on GitHub (@basseyriman) with reproducible open-source implementations"
    ]
  },
  {
    id: "10",
    number: "MC_03",
    criteria: "Mandatory Criterion (MC) — Founder Track Record",
    criteriaCategory: "MC",
    title: "RimansTech Industries Founder & London Playtesting Event",
    subtitle: "UK Companies House No. 17597995 (Inc. 24 Nov 2026 • Pre-Revenue)",
    pages: 3,
    fileSize: "3.81 MB",
    pdfUrl: "/dossiers/10_MC_OC1_RimansTech_Industries_Founder_and_Ecosystem_Traction_Dossier.pdf",
    highlights: [
      "Founder & sole active director across 5 proprietary AI product deployments",
      "Completed inaugural AI Quest London playtest (13 Nov 2026) with photos & 4 YouTube videos",
      "Pre-revenue UK studio building applied AI research and education products"
    ]
  }
]

export function EvidenceVaultSection() {
  const [filter, setFilter] = useState<string>("ALL")

  const filteredDossiers = filter === "ALL" 
    ? dossiers 
    : dossiers.filter(d => d.criteriaCategory === filter || (filter === "MC" && d.criteria.includes("Mandatory")))

  return (
    <section id="vault" className="py-24 relative overflow-hidden bg-black/40 border-t border-border/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-14">
          <Badge variant="outline" className="mb-4 text-xs font-mono font-medium border-primary/40 text-primary bg-primary/5">
            <ShieldCheck className="h-3.5 w-3.5 mr-1.5 text-primary inline" />
            Official Governance & Endorsement Dossier
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground mb-4">
            Tech Nation Evidence Vault
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Ten strictly formatted, 3-page technical evidence dossiers demonstrating Mandatory Criterion (MC), Optional Criterion 2 (OC2), and Optional Criterion 3 (OC3) for UK Global Talent (Exceptional Promise) in Digital Technology.
          </p>
        </div>

        {/* Mandatory Core Documents Card */}
        <div className="max-w-6xl mx-auto mb-12 p-7 rounded-2xl border border-primary/30 bg-gradient-to-br from-card/90 via-primary/5 to-card/90 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <Badge className="bg-primary/20 text-primary border border-primary/40 font-mono text-xs">MANDATORY APPLICATION CORE</Badge>
                <Badge variant="outline" className="border-emerald-500/40 text-emerald-300 font-mono text-xs">3 Pages Each • Verified PDFs</Badge>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                Executive CV & Recommendation Letters (3 of 3)
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Official documents referencing all 10 technical dossiers (MC_01–03, OC2_01–02, OC3_01–05), endorsed by Prof. Claudio Angione (Teesside University), Barry Evans (Deloitte UK), and Dr. Tokunbo Alaga Olorundami (York St John University).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button size="sm" className="font-mono text-xs bg-white text-neutral-950 hover:bg-neutral-200 font-bold gap-1.5 shadow-md shadow-white/10 rounded-lg" asChild>
                <a href="/dossiers/00_MANDATORY_Bassey_Riman_Executive_CV_3Pages.pdf" target="_blank" rel="noopener noreferrer">
                  <Download className="h-3.5 w-3.5" />
                  Executive CV (3 Pages)
                </a>
              </Button>
              <Button size="sm" variant="outline" className="font-mono text-xs border-primary/40 text-white hover:bg-white/[0.05] hover:border-primary gap-1.5 rounded-lg" asChild>
                <a href="/dossiers/00_MANDATORY_Bassey_Riman_Personal_Statement.pdf" target="_blank" rel="noopener noreferrer">
                  <FileText className="h-3.5 w-3.5 text-primary" />
                  Personal Statement (PDF)
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { label: "All 10 Dossiers", value: "ALL" },
            { label: "MC: Recognition (3)", value: "MC" },
            { label: "OC2: Outside Work (2)", value: "OC2" },
            { label: "OC3: Contribution (5)", value: "OC3" },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`px-4 py-2 text-xs font-mono rounded-lg transition-all border ${
                filter === tab.value
                  ? "bg-white/[0.08] text-white border-primary shadow-[0_0_15px_rgba(222,192,119,0.25)] font-bold"
                  : "bg-card/40 text-muted-foreground border-border/60 hover:text-foreground hover:bg-card/70"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dossiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {filteredDossiers.map((dossier) => (
            <Card
              key={dossier.id}
              className="p-5 bg-card/60 backdrop-blur-md border border-border/70 hover:border-primary/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline" className="font-mono text-[11px] border-primary/30 text-primary bg-primary/5">
                    {dossier.number}
                  </Badge>
                  <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
                    <span>{dossier.pages} Pages</span>
                    <span>•</span>
                    <span>{dossier.fileSize}</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-base font-bold text-foreground tracking-tight leading-snug">
                    {dossier.title}
                  </h4>
                  <p className="text-xs text-primary font-mono mt-0.5">
                    {dossier.subtitle}
                  </p>
                  <p className="text-[11px] text-muted-foreground font-mono mt-1">
                    {dossier.criteria}
                  </p>
                </div>

                <ul className="space-y-1.5 pt-1 text-xs text-muted-foreground">
                  {dossier.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 mt-4 border-t border-border/50 flex items-center justify-between gap-2">
                <Button size="sm" variant="secondary" className="w-full text-xs font-mono gap-1.5 hover:bg-primary/20 hover:text-foreground" asChild>
                  <a href={dossier.pdfUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="h-3.5 w-3.5 text-primary" />
                    Download 3-Page Spec (PDF)
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  )
}
