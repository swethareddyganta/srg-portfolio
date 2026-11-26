"use client"

import Link from "next/link"
import Image from "next/image"
import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react"
import { useMemo, useRef, useState } from "react"

type ProjectCardData = {
  id: string
  country: string
  city: string
  title: string
  subtitle: string
  description: string
  image: string
  tags: string[]
  year: string
  githubLink: string
  appLink?: string
  paperLink?: string
  accent: string
}

const projectCards: ProjectCardData[] = [
  {
    id: "planlingo",
    country: "USA",
    city: "PlanLingo",
    title: "PlanLingo : AI-powered productivity platform",
    subtitle: "Duolingo taught you to speak languages. PlanLingo teaches you to speak productivity.",
    description:
      "Transforms vague daily intentions into optimized schedules with reminders, rich visualizations, and weekly reports.",
    image: "/images/Planlingo_app.png",
    tags: ["Next.js", "Vite", "FastAPI", "Python", "GroqAPI", "AI"],
    year: "2025",
    githubLink: "https://github.com/swethareddyganta/PlanLingo",
    appLink: "https://planlingo.swethareddyganta.com",
    accent: "#f5c76d",
  },
  {
    id: "llm-redhat-toolkit",
    country: "AI",
    city: "LLM RedHat Toolkit",
    title: "LLM RedHat Toolkit",
    subtitle: "Enterprise-Grade LLM Deployment Platform",
    description:
      "Built an LLM-based interactive platform integrating LangChain with enterprise data sources and custom RAG pipelines. Deployed LLM inference with Streamlit UI and Docker containers for scalable and modular access to fine-tuned models.",
    image: "/images/project-5.png",
    tags: ["Large Language Models", "LangChain", "Streamlit", "Docker", "Model Inference", "RAG"],
    year: "2024",
    githubLink: "https://github.com/swethareddyganta/LLM_Redhat_Toolkit",
    accent: "#a7d8ff",
  },
  {
    id: "intelli-chat",
    country: "GCP",
    city: "Intelli-Chat",
    title: "Intelli-Chat",
    subtitle: "AI-Powered Conversational System",
    description:
      "Deployed an AI chatbot on GCP processing 60,000+ documents with hybrid retrieval-augmented generation approach.",
    image: "/images/project-1.png",
    tags: ["NLP", "LLMs", "OpenAI API"],
    year: "2023",
    githubLink: "https://github.com/swethareddyganta/intelli-chat",
    accent: "#a7f3d0",
  },
  {
    id: "translation-system",
    country: "NLP",
    city: "Multi-Language Translation System",
    title: "Multi-Language Translation System",
    subtitle: "Neural Machine Translation",
    description:
      "Built production-ready neural translation system supporting 5+ language pairs with 85% BLEU score using sequence-to-sequence architecture.",
    image: "/images/project-3.png",
    tags: ["Seq2Seq", "LSTM", "Attention Mechanism"],
    year: "2022",
    githubLink: "https://github.com/swethareddyganta/Language-Translation",
    accent: "#c4b5fd",
  },
  {
    id: "tokenization-challenges",
    country: "GPT",
    city: "Tokenization Challenges",
    title: "Tokenization Challenges in Multilingual GPT",
    subtitle: "NLP Research & Implementation",
    description:
      "Researched and implemented optimized tokenization for multilingual language models, improving efficiency by 60% for non-English languages.",
    image: "/images/project-2.png",
    tags: ["NLP", "Multilingual", "GPT"],
    year: "2023",
    githubLink: "https://github.com/swethareddyganta/teluguGPT",
    paperLink: "http://proceeding.conferenceworld.in/ICIIRS-2023/10.pdf",
    accent: "#f9a8d4",
  },
  {
    id: "meme-persuasion-detection",
    country: "ML",
    city: "Meme Persuasion Detection",
    title: "Meme Persuasion Detection",
    subtitle: "Multimodal Content Analysis",
    description:
      "Developed multimodal classification system for detecting persuasion techniques in internet memes with 78% accuracy using BERT and ResNet-50.",
    image: "/images/project-4.png",
    tags: ["Multimodal ML", "Computer Vision", "NLP"],
    year: "2023",
    githubLink: "https://github.com/swethareddyganta/MemePersuasionDetection",
    accent: "#7dd3fc",
  },
  {
    id: "tokenization-research",
    country: "RESEARCH",
    city: "Telugu GPT Research",
    title: "Tokenization Challenges in Multilingual GPT",
    subtitle: "Guide: Prof. Rohini Srihari",
    description:
      "Optimized tokenization in multilingual language models, improving efficiency by 60% for non-English languages. Developed language-specific preprocessing pipelines, reducing token usage per prompt from 70-100 to 18-25. Conducted comparative analysis between native script and transliterated text, demonstrating significant computational advantages. Created a specialized preprocessing framework for Telugu language that can be extended to other Indic languages, enhancing the accessibility of large language models for non-English users.",
    image: "/images/researchpaper3.png",
    tags: ["Python", "NLP", "GPT", "Tokenization", "Multilingual", "Preprocessing"],
    year: "2023",
    githubLink: "https://github.com/swethareddyganta/teluguGPT",
    paperLink: "http://proceeding.conferenceworld.in/ICIIRS-2023/10.pdf",
    accent: "#f9a8d4",
  },
  {
    id: "automobile-fraud-detection-research",
    country: "RESEARCH",
    city: "Automobile Fraud Detection",
    title: "Fraud Detection in Automobile Insurance Claims using Machine Learning Algorithms",
    subtitle: "Guide: Prof. Nasrin Akhter",
    description:
      "Engineered ML pipeline for fraud detection achieving 78% accuracy and 81% AUC using ensemble methods. Implemented data balancing and feature engineering techniques to optimize model performance on imbalanced datasets. Developed ML models (RF, KNN, DT, SVM) for fraud detection, selecting Random Forest as optimal. Conducted extensive evaluation despite data imbalance, demonstrating RF's superior performance over other models.",
    image: "/images/researchpaper2.png",
    tags: ["Machine Learning", "Random Forest", "Data Analysis", "Model Evaluation", "Python"],
    year: "2023",
    githubLink: "#",
    paperLink: "http://proceeding.conferenceworld.in/ICIIRS-2023/13.pdf",
    accent: "#a7f3d0",
  },
  {
    id: "image-augmentation-research",
    country: "RESEARCH",
    city: "Image Augmentation",
    title: "A Quantitative Analysis of Basic vs. Deep Learning-based Image Data Augmentation Techniques",
    subtitle: "Guide: Prof. Rohini Srihari",
    description:
      "Conducted research on deep learning-based image augmentation techniques, achieving 98.57% accuracy on MNIST dataset. Implemented and evaluated various data augmentation strategies to improve model robustness and generalization. Evaluated computational burden, storage requirements, and performance to recommend cost-effective augmentation strategies. Published findings in IEEE ICSES 2021, contributing to enhanced robustness in deep learning pipelines.",
    image: "/images/researchpaper1.png",
    tags: ["Computer Vision", "Deep Learning", "TensorFlow", "Image Augmentation", "Model Optimization"],
    year: "2021",
    githubLink: "#",
    paperLink: "https://ieeexplore.ieee.org/abstract/document/9633781",
    accent: "#a7d8ff",
  },
]

export default function IconicProjectCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const dragStartX = useRef<number | null>(null)
  const dragOffsetRef = useRef(0)

  const activeProject = projectCards[activeIndex]

  const cards = useMemo(
    () =>
      projectCards.map((project, index) => {
        const relative = (index - activeIndex + projectCards.length) % projectCards.length
        const normalized = relative > projectCards.length / 2 ? relative - projectCards.length : relative
        const isActive = normalized === 0
        const abs = Math.abs(normalized)

        return {
          ...project,
          relative: normalized,
          isActive,
          offsetX: normalized * 120,
          translateZ: isActive ? 220 : abs === 1 ? 170 : 80,
          scale: isActive ? 1 : abs === 1 ? 0.8 : 0.66,
          opacity: isActive ? 1 : abs <= 2 ? 0.72 : 0.2,
          rotateY: isActive ? 0 : normalized * 58,
          blur: isActive ? 0 : abs * 0.6,
        }
      }),
    [activeIndex],
  )

  const changeSlide = (direction: number) => {
    setActiveIndex((current) => (current + direction + projectCards.length) % projectCards.length)
  }

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = event.clientX
    dragOffsetRef.current = 0
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return
    dragOffsetRef.current = event.clientX - dragStartX.current
  }

  const handlePointerUp = () => {
    if (dragStartX.current === null) return

    const threshold = 60
    if (dragOffsetRef.current > threshold) {
      changeSlide(-1)
    } else if (dragOffsetRef.current < -threshold) {
      changeSlide(1)
    }

    dragStartX.current = null
    dragOffsetRef.current = 0
  }

  return (
    <section id="projects" className="section border-t border-gray-800 bg-[#0b1020]">
      <div className="container-xl">
        <div className="mb-8 text-center">
          <div className="mb-3 text-[10px] font-medium uppercase tracking-[0.38em] text-violet-300/80">
            GRAND WONDERS
          </div>
          <h2 className="font-serif text-3xl text-white md:text-5xl">Iconic Projects</h2>
        </div>

        <div
          className="relative mx-auto h-[620px] max-w-[1200px] overflow-hidden"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          style={{ perspective: "1200px" }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,27,47,0.4),rgba(9,12,19,0.95)_62%)]" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="relative h-[480px] w-[760px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              {cards.map((project) => (
                <div
                  key={project.id}
                  className="absolute left-1/2 top-1/2"
                  style={{
                    transform: `translate(-50%, -50%) rotateY(${project.rotateY}deg) translateZ(${project.translateZ}px) translateX(${project.offsetX}px) scale(${project.scale})`,
                    opacity: project.opacity,
                    filter: `blur(${project.blur}px) saturate(${project.isActive ? 1.1 : 0.8})`,
                    transformStyle: "preserve-3d",
                    transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease, filter 500ms ease",
                  }}
                >
                  <div
                    className="group relative h-[440px] w-[290px] overflow-hidden rounded-[18px] border border-white/15 bg-slate-950/80 shadow-[0_24px_50px_rgba(0,0,0,0.48)]"
                    style={{
                      boxShadow: project.isActive ? `0 0 30px ${project.accent}55` : "0 24px 50px rgba(0,0,0,0.48)",
                    }}
                  >
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]" />
                    <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 text-[10px] font-medium uppercase tracking-[0.24em] text-white/80">
                      <span className="rounded-full border border-white/15 bg-black/20 px-2.5 py-1" style={{ color: project.accent }}>
                        {project.country}
                      </span>
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: project.accent, boxShadow: `0 0 12px ${project.accent}` }} />
                    </div>

                    <div className="absolute inset-x-4 top-12 bottom-20 rounded-[22px] border border-white/10 bg-black/20 p-3">
                      <div className="relative h-full overflow-hidden rounded-[16px] border border-white/10 bg-slate-950/80">
                        <Image
                          src={project.image}
                          alt={project.city}
                          fill
                          className="object-contain"
                          sizes="(max-width: 768px) 50vw, 290px"
                        />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_40%)]" />
                      </div>
                    </div>

                    <div className="absolute inset-x-4 bottom-4 top-[calc(100%-140px)] border-t border-white/10 pt-4">
                      <div className="text-[11px] uppercase tracking-[0.22em] text-gray-400">{project.year}</div>
                      <div className="mt-2 text-2xl font-medium tracking-[-0.05em] text-white">{project.city}</div>
                      <div className="mt-2 text-[11px] text-gray-400">{project.subtitle}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-6 flex flex-col items-center justify-center">
            <div className="mb-4 flex items-center gap-4">
              <button
                aria-label="Previous project"
                onClick={() => changeSlide(-1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white transition-colors hover:bg-white/10"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                aria-label="Next project"
                onClick={() => changeSlide(1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white transition-colors hover:bg-white/10"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="text-[10px] uppercase tracking-[0.34em] text-gray-500">DRAG OR SWIPE HORIZONTALLY</div>
          </div>
        </div>

        <div className="mt-10 mx-auto max-w-4xl rounded-[24px] border border-white/8 bg-white/[0.02] p-5 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="text-[10px] uppercase tracking-[0.28em] text-violet-300/80">Featured project</div>
              <h3 className="mt-2 text-2xl font-medium text-white">{activeProject.title}</h3>
              <p className="mt-2 text-sm text-gray-300">{activeProject.subtitle}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {activeProject.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/10 bg-black/35 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-gray-300">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-gray-400">{activeProject.description}</p>

          <div className="mt-6 flex flex-wrap gap-4">
            {activeProject.githubLink && (
              <Link
                href={activeProject.githubLink}
                target="_blank"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/10"
              >
                <Github className="h-4 w-4" />
                GitHub
              </Link>
            )}
            {activeProject.appLink && (
              <Link
                href={activeProject.appLink}
                target="_blank"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/10"
              >
                <ExternalLink className="h-4 w-4" />
                App
              </Link>
            )}
            {activeProject.paperLink && (
              <Link
                href={activeProject.paperLink}
                target="_blank"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/10"
              >
                <ExternalLink className="h-4 w-4" />
                Research
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
