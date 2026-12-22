import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Award, BrainCircuit, MapPin, Rocket, Sparkles } from "lucide-react"
import EducationCard from "@/components/education-card"

const strengths = [
  {
    title: "AI product thinking",
    description: "I focus on turning research ideas into user-facing systems that are practical, measurable, and resilient in production.",
  },
  {
    title: "Applied machine learning",
    description: "From NLP and CV to optimization and fraud detection, I build models that solve real constraints and improve decision quality.",
  },
  {
    title: "Reliable engineering",
    description: "I work across APIs, integrations, workflows, and product code to ship systems that are maintainable and secure.",
  },
]

const values = [
  "Designing systems that are explainable and trustworthy",
  "Bridging research and product execution",
  "Creating tools that help humans make smarter decisions",
  "Shipping with clarity, ownership, and measurable impact",
]

export default function AboutPage() {
  return (
    <main className="min-h-screen text-white pt-24">
      <section className="section pt-8 pb-6">
        <div className="container-xl">
          <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-10">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="inline-block text-sm font-medium text-purple-400 mb-4 px-3 py-1 bg-purple-400/10 rounded-full">
                About
              </div>
              <h1 className="headline mb-6">
                <span className="gradient-text">Building AI that feels useful.</span>
              </h1>
              <p className="subheadline mb-6 max-w-2xl">
                I&apos;m Swetha Reddy Ganta, an AI engineer exploring how machine learning, product thinking, and clean engineering can create meaningful experiences.
              </p>
              <p className="text-gray-300 text-base leading-8 max-w-2xl">
                My work sits at the intersection of research and implementation. I enjoy building products that handle real-world complexity, from intelligent assistants and enterprise workflows to prompt-driven applications and data-heavy decision systems.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-purple-500/20 via-violet-500/20 to-blue-500/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-3 shadow-[0_0_40px_rgba(181,117,63,0.18)]">
                <div className="relative h-[460px] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src="/images/profile-about.jpeg"
                    alt="Swetha Reddy Ganta"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-gray-800 pt-12">
        <div className="container-xl">
          <div className="text-center mb-10">
            <div className="inline-block text-sm font-medium text-purple-400 mb-4 px-3 py-1 bg-purple-400/10 rounded-full">
              Core strengths
            </div>
            <h2 className="headline">The way I work</h2>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {strengths.map((item, index) => (
              <div key={item.title} className="card p-6 h-full">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 border border-gray-800 text-lg font-semibold text-purple-300">
                  {index + 1}
                </div>
                <h3 className="text-xl font-medium mb-3">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-7">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-gray-800 pt-12">
        <div className="container-xl grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-xl bg-purple-500/10 p-2 text-purple-300">
                <BrainCircuit className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-medium">My approach</h3>
            </div>
            <ul className="space-y-4 text-sm text-gray-300">
              {values.map((value) => (
                <li key={value} className="flex gap-3">
                  <span className="mt-1 text-purple-300">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-xl bg-blue-500/10 p-2 text-blue-300">
                <Rocket className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-medium">Career snapshot</h3>
            </div>
            <div className="space-y-6 text-sm text-gray-300">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 text-purple-300" />
                <div>
                  <div className="font-medium text-white">Based in the United States</div>
                  <div className="text-gray-400">Working across AI products, enterprise solutions, and applied research.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="mt-1 h-4 w-4 text-purple-300" />
                <div>
                  <div className="font-medium text-white">Current focus</div>
                  <div className="text-gray-400">AI product engineering, workflow automation, enterprise integrations, and applied research with a focus on building useful, production-ready systems.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="mt-1 h-4 w-4 text-purple-300" />
                <div>
                  <div className="font-medium text-white">Walmart Global Tech</div>
                  <div className="text-gray-400">Full Stack Software Developer since November 2025: Java/Spring Boot and Next.js platforms, multi-agent systems on Google ADK and A2A, and RAG-based MCP servers for enterprise teams.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-gray-800 pt-12">
        <div className="container-xl">
          <div className="text-center mb-10">
            <div className="inline-block text-sm font-medium text-purple-400 mb-4 px-3 py-1 bg-purple-400/10 rounded-full">
              Education
            </div>
            <h2 className="headline">Academic foundation</h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <EducationCard
              institution="University at Buffalo, State University of New York"
              degree="Master of Science in Engineering Science"
              specialization="Artificial Intelligence"
              period="Aug. 2023 – Dec. 2024"
              location="Buffalo, NY"
              image="/images/university-at-buffalo.jpeg"
              link="https://www.buffalo.edu/"
            />
            <EducationCard
              institution="Kakatiya Institute of Technology and Science, Warangal"
              degree="Bachelor of Technology"
              specialization="Computer Science"
              period="Aug. 2019 – May 2023"
              location="Warangal, India"
              image="/images/kakatiya-university.jpeg"
              link="https://www.kitsw.ac.in/"
            />
          </div>
        </div>
      </section>
    </main>
  )
}
