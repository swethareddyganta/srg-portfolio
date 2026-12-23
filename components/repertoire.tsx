import { ChevronRight } from "lucide-react"

/**
 * Skills as an opening repertoire: what I build with as White, how I respond
 * with AI as Black, and the endgame fundamentals that decide real projects.
 * Native <details> keeps it keyboard- and screen-reader-friendly.
 */
const REPERTOIRE = [
  {
    side: "With White",
    tagline: "What I build with",
    open: true,
    lines: [
      { name: "Main line · backend", moves: ["Java", "Spring Boot", "Spring Security", "JPA / Hibernate", "REST APIs", "OpenAPI"] },
      { name: "Main line · frontend", moves: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "Server-Sent Events"] },
      { name: "Sideline", moves: ["Express", "Fastify", "Flask", "Django"] },
    ],
  },
  {
    side: "With Black",
    tagline: "How I respond with AI",
    open: true,
    lines: [
      { name: "Agents", moves: ["Google ADK", "A2A protocol", "Model Context Protocol", "Multi-agent systems", "LangChain", "CopilotKit"] },
      { name: "Retrieval", moves: ["RAG", "Hybrid search (RRF)", "Vector search", "Prompt caching", "Evaluation harnesses"] },
      { name: "Models", moves: ["Python", "PyTorch", "TensorFlow", "Transformers", "NLP", "Computer vision"] },
    ],
  },
  {
    side: "Endgames",
    tagline: "Fundamentals that win",
    open: false,
    lines: [
      { name: "Data", moves: ["Azure SQL", "MongoDB", "MySQL", "Redis", "Kafka"] },
      { name: "Delivery", moves: ["Docker", "Kubernetes", "CI/CD (Azure DevOps, GitHub Actions)", "AWS", "GCP", "Prometheus / Grafana"] },
      { name: "Quality", moves: ["Jest", "JUnit", "pytest", "Playwright", "SonarQube", "80%+ coverage gates"] },
      { name: "Security", moves: ["OAuth 2.0", "JWT", "SSO", "Role-based access", "Snyk", "Rate limiting"] },
    ],
  },
]

export default function Repertoire() {
  return (
    <section id="repertoire" className="section border-t border-gray-800">
      <div className="container-xl">
        <div className="text-center mb-12">
          <div className="inline-block text-sm font-medium text-purple-400 mb-4 px-3 py-1 bg-purple-400/10 rounded-full">Repertoire</div>
          <h2 className="headline">What I play</h2>
          <p className="subheadline mx-auto">Skills, arranged the way a chess player keeps an opening repertoire.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {REPERTOIRE.map((group) => (
            <details key={group.side} open={group.open} className="group card p-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-6 py-5 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block font-serif text-2xl italic text-white">{group.side}</span>
                  <span className="block text-sm text-gray-400">{group.tagline}</span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-gray-400 transition-transform group-open:rotate-90" />
              </summary>
              <div className="space-y-4 border-t border-gray-800 px-6 py-5">
                {group.lines.map((line) => (
                  <div key={line.name}>
                    <div className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-gray-500">{line.name}</div>
                    <ol className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-sm">
                      {line.moves.map((move, i) => (
                        <li key={move} className="text-white/90">
                          <span className="text-gray-500">{i + 1}.</span> {move}
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
