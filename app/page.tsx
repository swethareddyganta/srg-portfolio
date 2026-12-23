import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ExternalLink, FileText, Github } from "lucide-react"
import IconicProjectCarousel from "@/components/iconic-project-carousel"
import { RESUME_HREF, SocialRow } from "@/components/social-dock"
import { StillLifeFrame } from "@/components/hero-still-life"
import InteractiveRoadmap from "@/components/interactive-roadmap"
import EducationCard from "@/components/education-card"
import { HelloLoop } from "@/components/hello-loop"
import OpeningMoves from "@/components/opening-moves"
import LiveStrip from "@/components/live-strip"
import EspressoSummary from "@/components/espresso-summary"
import { PourOverOnly } from "@/components/reading-mode"
import AnnotatedGame from "@/components/annotated-game"
import CoffeeBreak from "@/components/coffee-break"
import Repertoire from "@/components/repertoire"
import Endgame from "@/components/endgame"
import { MILESTONES } from "@/lib/milestones"

type ExperienceLink = { label: string; href: string }
type ExperienceCardProps = {
  title: string
  company: string
  companyLink?: string
  period: string
  description: string
  achievements: string[]
  image?: string
  projectLinks?: ExperienceLink[]
}

function ExperienceCard({ title, company, companyLink, period, description, achievements, image, projectLinks }: ExperienceCardProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-1">
        <div className="card overflow-hidden bg-white">
          <img src={image || "/placeholder.svg?height=200&width=300"} alt={company} className="w-full h-24 object-contain" />
        </div>
      </div>
      <div className="lg:col-span-2">
        <div className="card p-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
            <div>
              <h3 className="text-xl font-medium mb-1">{title}</h3>
              <Link href={companyLink || "#"} target="_blank" className="text-purple-400 text-sm mb-1 hover:text-purple-300 transition-colors">
                {company}
              </Link>
            </div>
            <p className="text-gray-400 text-sm whitespace-nowrap">{period}</p>
          </div>
          <p className="text-gray-300 text-sm mb-4 whitespace-pre-line">{description}</p>
          {achievements.length > 0 && (
            <>
              <h4 className="text-lg font-medium mb-3">Key Achievements</h4>
              <ul className="list-disc pl-5 space-y-1 text-gray-300 text-sm">
                {achievements.map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            </>
          )}
          {projectLinks && projectLinks.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-3">
              {projectLinks.map((p, i) => (
                <Link key={i} href={p.href} target="_blank" rel="noreferrer" className="button-secondary inline-flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4" />
                  {p.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

type StudyProps = {
  number: string
  name: string
  position: string
  solution: string
  live: string
  source: string
  mcp: string
  accent: string
}

/** A project presented the way a chess study is: the position, then the solution. */
function Study({ number, name, position, solution, live, source, mcp, accent }: StudyProps) {
  return (
    <article className="card flex h-full flex-col p-6 md:p-8">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-gray-400">{number}</span>
        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: accent }} aria-hidden />
      </div>
      <h3 className="font-serif text-3xl italic text-white">{name}</h3>
      <dl className="mt-5 space-y-4 text-sm">
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-500">Position</dt>
          <dd className="mt-1 text-gray-300">{position}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-500">Solution</dt>
          <dd className="mt-1 text-gray-300">{solution}</dd>
        </div>
      </dl>
      <div className="mt-auto pt-6">
        <div className="flex flex-wrap gap-3">
          <Link href={live} target="_blank" rel="noreferrer" className="button-primary inline-flex items-center gap-2">
            <ExternalLink className="h-4 w-4" /> Play it live
          </Link>
          <Link href={source} target="_blank" rel="noreferrer" className="button-secondary inline-flex items-center gap-2">
            <Github className="h-4 w-4" /> Source
          </Link>
        </div>
        <p className="mt-3 font-mono text-[11px] text-gray-400">
          MCP: <span className="select-all text-gray-300">{mcp}</span>
        </p>
      </div>
    </article>
  )
}

export default function Home() {
  return (
    <main id="top" className="min-h-screen text-white neon-scope">
      {/* Act 0 · The opening: the visitor makes the first move */}
      <section className="relative min-h-screen flex flex-col justify-center pb-10 md:pb-14">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-[800px] h-[800px] rounded-full bg-purple-600/10 blur-[120px] top-[10%] left-[50%] transform -translate-x-1/2"></div>
          <div className="absolute w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[100px] top-[40%] left-[30%]"></div>
        </div>
        <div className="container-xl relative z-10 pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="self-center">
              <span className="inline-flex items-center rounded-full border border-purple-500/40 bg-purple-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-purple-300">
                AI engineer • research builder
              </span>
              <h1 className="headline mt-6 mb-4">
                <span className="block text-3xl md:text-4xl lg:text-5xl font-medium text-white/90">
                  <HelloLoop />
                </span>
                <span className="block text-3xl md:text-4xl lg:text-5xl font-medium text-white/90">I&apos;m</span>
                <span className="hero-name block mt-2 font-serif italic">Swetha Reddy Ganta</span>
              </h1>
              <p className="subheadline mb-8 max-w-xl">
                My life runs on three C&apos;s - <strong className="font-medium text-white">chess</strong> to think,{" "}
                <strong className="font-medium text-white">code</strong> to build, and{" "}
                <strong className="font-medium text-white">coffee</strong> to keep both going.
              </p>
              <OpeningMoves />
              <p className="mt-5 text-sm text-gray-400">
                In a hurry?{" "}
                <Link href={RESUME_HREF} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-purple-300 hover:text-white">
                  <FileText className="h-3.5 w-3.5" /> Skip to the résumé
                </Link>
              </p>
            </div>
            <div className="relative lg:justify-self-center">
              <div className="pointer-events-none absolute -inset-10 rounded-full bg-gradient-to-br from-purple-500/25 via-fuchsia-500/20 to-blue-500/25 blur-3xl"></div>
              {/* Portrait with the chess / laptop / coffee still life around it; compact on phones. */}
              <StillLifeFrame className="mx-auto mt-10 w-52 sm:w-72 lg:w-80">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_0_40px_rgba(181,117,63,0.25)]">
                  <Image
                    src="/images/profile.jpg"
                    alt="Swetha Reddy Ganta smiling in Times Square, New York, at night"
                    fill
                    sizes="(min-width: 1024px) 20rem, (min-width: 640px) 18rem, 13rem"
                    className="object-cover"
                    priority
                  />
                </div>
              </StillLifeFrame>
              {/* Below xl the fixed dock is hidden, so the same links sit here. */}
              <SocialRow className="relative z-10 mt-10 xl:hidden" />
            </div>
          </div>
        </div>
      </section>

      {/* The three C's as they stand right now */}
      <LiveStrip />

      {/* Espresso: the thirty-second version (only in espresso mode) */}
      <EspressoSummary />

      <PourOverOnly>
        {/* Act 1 · The game: a real game, eight moves, a career */}
        <section id="game" className="section border-t border-gray-800 scroll-mt-16">
          <div className="container-xl">
            <div className="text-center mb-12">
              <div className="inline-block text-sm font-medium text-purple-400 mb-4 px-3 py-1 bg-purple-400/10 rounded-full">The game</div>
              <h2 className="headline">One game. Eight moves. A career.</h2>
              <p className="subheadline mx-auto">
                A rapid game I won as Black on Chess.com. Every milestone below is a move in it: pick one, hover a stop on the road, or play the whole thing through.
              </p>
            </div>
            <AnnotatedGame />
          </div>
        </section>
        <InteractiveRoadmap items={MILESTONES} />

        <CoffeeBreak line="Play the position in front of you, not the opponent you imagine." />

        {/* Act 2 · Studies: composed positions, solved */}
        <section id="studies" className="section border-t border-gray-800 scroll-mt-16">
          <div className="container-xl">
            <div className="text-center mb-12">
              <div className="inline-block text-sm font-medium text-purple-400 mb-4 px-3 py-1 bg-purple-400/10 rounded-full">Studies</div>
              <h2 className="headline">Positions I composed, then solved.</h2>
              <p className="subheadline mx-auto">
                Two multi-agent systems you can use right now, from the browser or from a coding agent over MCP. The full collection follows.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <Study
                number="Study 1 · code review"
                name="PR Council"
                position="One model reviewing a diff produces a long, flat list where real defects sit next to nitpicks, and nobody checks whether the claims are true."
                solution="Five specialists with narrow mandates (security, correctness, performance, tests, maintainability) read the pull request in parallel with read-only repository tools. A lead reviewer merges overlapping findings, re-reads the code behind each one, dismisses the false positives with a written reason and writes the verdict. An eval harness scores the council against a single agent on planted defects."
                live="https://pr-council.vercel.app"
                source="https://github.com/swethareddyganta/pr-council"
                mcp="https://pr-council.vercel.app/api/mcp"
                accent="#d6935a"
              />
              <Study
                number="Study 2 · research"
                name="Dossier"
                position="Research agents are good at finding things and bad at admitting what they did not find. A fluent report with confident citations is easy; checking each citation is the expensive part most systems skip."
                solution="A planner splits the question into briefs with boundaries. Researchers work them in parallel and may only report what they can quote. One auditor per source re-opens the page and grades every claim: supported, partial, unsupported or contradicted. The writer sees verified claims only, and the ledger of what was dropped ships with the report."
                live="https://dossier-research.vercel.app"
                source="https://github.com/swethareddyganta/dossier"
                mcp="https://dossier-research.vercel.app/api/mcp"
                accent="#c9a66b"
              />
            </div>
          </div>
        </section>
        <IconicProjectCarousel />

        <CoffeeBreak line="Every line here is one I'd defend move by move." attribution="second cup" />

        {/* Game record: the long-form notes */}
        <section id="experience" className="section border-t border-gray-800 scroll-mt-16">
          <div className="container-xl">
            <div className="text-center mb-16">
              <div className="inline-block text-sm font-medium text-purple-400 mb-4 px-3 py-1 bg-purple-400/10 rounded-full">Game record</div>
              <h2 className="headline">Professional Journey</h2>
              <p className="subheadline mx-auto">The long-form notes behind the moves.</p>
            </div>
            <div className="space-y-12">
              <ExperienceCard
                title="Full Stack Software Developer"
                company="Walmart Global Tech"
                companyLink="https://tech.walmart.com/"
                period="Nov 2025 – Present"
                description="Building an end-to-end assessment platform on Java/Spring Boot and Next.js/React/TypeScript that replaced a manual Excel process across 4,500 applications, cutting a 3–4 month cycle to about 2 minutes, alongside agentic AI tooling on Google ADK and A2A and a RAG-based MCP server for policy search."
                image="/images/walmart-global-tech.svg"
                achievements={[
                  "Designed and built 40+ production REST APIs with authentication, pagination, filtering, validation and consistent errors, secured with SSO, JWT validation and Spring Security role-based access.",
                  "Built bulk assessment sending, custom templates, a status dashboard, a review queue and an automated notification and escalation service on Spring @Scheduled with SMTP fallback.",
                  "Built a multi-agent platform on Google ADK that coordinates sub-agents over A2A for Kafka incident root-cause analysis, with Redis-backed SSE streaming of live incident updates.",
                  "Launched a RAG policy-search MCP server with Reciprocal Rank Fusion hybrid search and Redis prompt caching; raised agent payload capacity 16x with a Redis artifact service.",
                  "Shipped engineering-health dashboards for 10,000+ managers and kept releases at 80%+ test coverage (Jest, JUnit, pytest) behind SonarQube quality gates.",
                ]}
                projectLinks={[]}
              />

              <ExperienceCard
                title="Software Engineer I"
                company="Arrant Tech"
                companyLink="#"
                period="Apr 2025 – Nov 2025"
                description="Shipped a cleanroom HVAC compliance platform on Next.js/TypeScript with a Django backend, led a Workday implementation with Azure DevOps CI/CD, and built Python NLP and RAG services that fed candidate and job-fit data into Workday Extend."
                image="/images/experience-1.jpeg"
                achievements={[
                  "Automated GMP compliance calculations, cutting manual engineering effort by 30%.",
                  "Boosted identity-match accuracy by 65% across 10K+ LinkedIn, GitHub and Instagram profiles with a Python NLP matching engine on microservices.",
                  "Integrated RAG pipelines into Workday Extend, lowering campaign processing latency by 40%.",
                  "Implemented JWT/OAuth 2.0 authentication with API rate limiting, reducing SQL injection and XSS vulnerabilities by 30%.",
                ]}
                projectLinks={[
                  { label: "Virtual Clean Rooms", href: "https://clean-room-ten.vercel.app/" },
                  { label: "LifeConnect", href: "https://lifeconnect-74hf.vercel.app/" },
                ]}
              />

              <ExperienceCard
                title="Artificial Intelligence Research Intern"
                company="Kakatiya Institute of Technology and Science"
                companyLink="https://www.kitsw.ac.in/"
                period="Feb 2023 – Jun 2023"
                description="Optimized tokenization in multilingual language models, improving efficiency by 60% for non-English languages. Developed language-specific preprocessing pipelines, reducing token usage per prompt from 70-100 to 18-25."
                image="/images/kakatiya-university.jpeg"
                achievements={[]}
              />
              <ExperienceCard
                title="Machine Learning Research Intern"
                company="Kakatiya Institute of Technology and Science"
                companyLink="https://www.kitsw.ac.in/"
                period="Mar 2023 – Jul 2023"
                description="Engineered ML pipeline for fraud detection achieving 78% accuracy and 81% AUC using ensemble methods. Implemented data balancing and feature engineering techniques to optimize model performance on imbalanced datasets."
                achievements={[]}
                image="/images/kakatiya-university.jpeg"
              />
            </div>
            <div className="text-center mt-12">
              <Link href="/experience" className="button-secondary inline-flex items-center">
                View full experience
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="section border-t border-gray-800">
          <div className="container-xl">
            <div className="text-center mb-16">
              <div className="inline-block text-sm font-medium text-purple-400 mb-4 px-3 py-1 bg-purple-400/10 rounded-full">Education</div>
              <h2 className="headline">Academic Background</h2>
              <p className="subheadline mx-auto">Foundation in Artificial Intelligence and computer science</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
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

        {/* Act 3 · Repertoire */}
        <Repertoire />
      </PourOverOnly>

      {/* Act 4 · Endgame: the site ends on purpose */}
      <Endgame />

      {/* Footer */}
      <footer className="py-12 border-t border-gray-800">
        <div className="container-xl">
          <div className="flex flex-col items-center">
            <div className="mb-6">
              <Link href="/" className="text-lg font-medium text-white">
                SRG
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mb-6">
              <Link href="/projects" className="text-sm text-gray-400 hover:text-white transition-colors">Projects</Link>
              <Link href="/experience" className="text-sm text-gray-400 hover:text-white transition-colors">Experience</Link>
              <Link href="/technical-expertise" className="text-sm text-gray-400 hover:text-white transition-colors">Skills</Link>
              <Link href={RESUME_HREF} className="text-sm text-gray-400 hover:text-white transition-colors" target="_blank" rel="noreferrer">Resume</Link>
            </div>
            <div className="flex space-x-6 mb-2">
              <Link href="mailto:swethaganta0408@gmail.com" className="text-gray-400 hover:text-white transition-colors"><span className="text-sm">Email</span></Link>
              <Link href="https://www.linkedin.com/in/swetha-reddy-ganta" className="text-gray-400 hover:text-white transition-colors" target="_blank"><span className="text-sm">LinkedIn</span></Link>
              <Link href="https://github.com/swethareddyganta" className="text-gray-400 hover:text-white transition-colors" target="_blank"><span className="text-sm">GitHub</span></Link>
            </div>
            <div className="mt-4 text-center text-sm text-gray-500">© {new Date().getFullYear()} Swetha Reddy Ganta. All rights reserved.</div>
            <div className="mt-2 text-center font-mono text-[11px] text-gray-600">Press ⌘K (Ctrl+K) to move anywhere on this site.</div>
          </div>
        </div>
      </footer>
    </main>
  )
}
