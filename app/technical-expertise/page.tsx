import Link from "next/link"
import {
  ArrowLeft,
  Brain,
  Cloud,
  Code2,
  Database,
  Gauge,
  Sparkles,
  Workflow,
} from "lucide-react"

const skillGroups = [
  {
    title: "AI, ML & Data Science",
    icon: Brain,
    description: "Applied intelligence, experimentation, and research-driven product decisions.",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing",
      "Computer Vision",
      "Generative AI",
      "Large Language Models",
      "Prompt Engineering",
      "RAG",
      "Retrieval-Augmented Generation",
      "Agentic Workflows",
      "Model Evaluation",
      "Feature Engineering",
      "Data Preprocessing",
      "Statistical Analysis",
      "Experimentation",
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Tableau",
    ],
  },
  {
    title: "Software Engineering",
    icon: Code2,
    description: "End-to-end product engineering across interfaces, integrations, and business logic.",
    skills: [
      "Python",
      "JavaScript",
      "TypeScript",
      "Next.js",
      "React",
      "Node.js",
      "HTML",
      "CSS",
      "Java",
      "C/C++",
      "SQL",
      "MATLAB",
      "REST APIs",
      "JWT",
      "OAuth 2.0",
      "Flask",
      "FastAPI",
      "Microservices",
      "System Architecture",
      "SDLC",
      "Agile Development",
      "Jira",
    ],
  },
  {
    title: "Cloud, Infrastructure & Delivery",
    icon: Cloud,
    description: "Scalable deployment, secure architecture, and application reliability.",
    skills: [
      "AWS",
      "AWS Architecture",
      "Amazon SageMaker",
      "VPC",
      "High Availability",
      "Cloud Deployment",
      "OCI",
      "Oracle Cloud",
      "Docker",
      "Containerized Apps",
      "Git",
      "GitHub",
      "DevOps Mindset",
      "Production Systems",
      "Security Patterns",
      "Rate Limiting",
    ],
  },
  {
    title: "Data, Analytics & Optimization",
    icon: Database,
    description: "Turning raw information into usable insights and measurable product value.",
    skills: [
      "Data Analysis",
      "Business Intelligence",
      "Visualization",
      "Exploratory Data Analysis",
      "Optimization Algorithms",
      "A/B Thinking",
      "Model Tuning",
      "Performance Optimization",
      "Data Storytelling",
      "MongoDB",
      "Oracle DB",
      "Vector Search",
      "Similarity Search",
      "RAG Pipelines",
    ],
  },
  {
    title: "Product & Workflow Systems",
    icon: Workflow,
    description: "Designing workflows that connect users, data, and decision-making in real environments.",
    skills: [
      "Enterprise Application Development",
      "Workflow Automation",
      "Process Design",
      "Business Operations",
      "Cross-functional Delivery",
      "Product Thinking",
      "User-Centered Design",
      "Automation Strategy",
      "Workday Extend",
      "Retail Technology",
      "Customer-Facing Systems",
      "Interoperability",
    ],
  },
  {
    title: "Core Strengths",
    icon: Gauge,
    description: "The practical strengths that help research turn into reliable products.",
    skills: [
      "Research-to-Product Translation",
      "Technical Communication",
      "Problem Solving",
      "Product Discovery",
      "Systems Thinking",
      "Rapid Prototyping",
      "Debugging",
      "Architecture Design",
      "Secure Integration",
      "Operational Thinking",
      "Collaboration",
      "Leadership",
    ],
  },
]

const quickStack = [
  "AI Engineer",
  "Software Engineer",
  "Research Builder",
  "ML & NLP",
  "LLM Applications",
  "Product Systems",
]

export default function TechnicalExpertisePage() {
  return (
    <main className="min-h-screen bg-black text-white pt-24">
      <section className="section pt-8 pb-10">
        <div className="container-xl">
          <Link
            href="/"
            className="inline-flex items-center text-gray-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>

          <div className="mt-10 max-w-4xl">
            <div className="inline-block rounded-full border border-purple-500/40 bg-purple-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-purple-300">
              Resume-aligned expertise
            </div>
            <h1 className="mt-5 text-4xl font-medium text-white md:text-5xl lg:text-6xl">
              Technical Expertise
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-gray-400">
              A practical skill stack built around AI, software engineering, product delivery, and applied research.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-10">
        <div className="container-xl">
          <div className="flex flex-wrap gap-3">
            {quickStack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-gray-800 bg-white/3 px-4 py-2 text-sm text-gray-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-xl">
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map(({ title, description, skills, icon: Icon }) => (
              <div
                key={title}
                className="rounded-2xl border border-gray-800 bg-white/[0.02] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-medium text-white">{title}</h2>
                </div>

                <p className="mb-5 text-sm text-gray-400">{description}</p>

                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-gray-700 bg-gray-900/80 px-3 py-1.5 text-xs text-gray-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-gray-800 bg-black/80">
        <div className="container-xl">
          <div className="text-center">
            <div className="inline-block rounded-full border border-violet-500/40 bg-violet-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-violet-300">
              Current stack
            </div>
            <h2 className="mt-5 text-3xl font-medium text-white md:text-4xl">Built for AI products and production systems</h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-gray-800 bg-white/[0.02] p-5">
              <Sparkles className="mb-4 h-6 w-6 text-violet-300" />
              <h3 className="mb-2 text-lg font-medium text-white">AI Products</h3>
              <p className="text-sm text-gray-400">LLM-powered experiences, agent workflows, and research-to-product transitions.</p>
            </div>
            <div className="rounded-2xl border border-gray-800 bg-white/[0.02] p-5">
              <Code2 className="mb-4 h-6 w-6 text-cyan-300" />
              <h3 className="mb-2 text-lg font-medium text-white">Full-stack Engineering</h3>
              <p className="text-sm text-gray-400">Frontend, backend, APIs, auth, and system design for scalable development.</p>
            </div>
            <div className="rounded-2xl border border-gray-800 bg-white/[0.02] p-5">
              <Database className="mb-4 h-6 w-6 text-emerald-300" />
              <h3 className="mb-2 text-lg font-medium text-white">Data & Models</h3>
              <p className="text-sm text-gray-400">ML pipelines, evaluation, optimization, and data-rich decision systems.</p>
            </div>
            <div className="rounded-2xl border border-gray-800 bg-white/[0.02] p-5">
              <Cloud className="mb-4 h-6 w-6 text-amber-300" />
              <h3 className="mb-2 text-lg font-medium text-white">Cloud & Deployment</h3>
              <p className="text-sm text-gray-400">Secure, reliable cloud-native implementation and deployment practices.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
