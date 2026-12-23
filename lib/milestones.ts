/**
 * Career milestones. Each one is also a "move" in the annotated game that runs
 * through the home page: `ply` is the half-move after which the board shows the
 * position for that chapter, `glyph` is the annotation symbol, `note` the line
 * of commentary. The roadmap and the game board share this list, in this order.
 */
export type Milestone = {
  id: string
  date: string
  title: string
  subtitle?: string
  type: "education" | "experience" | "project" | "internship"
  description: string
  location?: string
  links?: Array<{ label: string; href: string; external?: boolean; type: "paper" | "certificate" | "github" }>
  tags?: string[]
  isCurrent?: boolean
  ply: number
  glyph: "" | "!?" | "!" | "!!"
  note: string
}

export const MILESTONES: Milestone[] = [
  {
    id: "edu-btech",
    date: "Aug 2019 – May 2023",
    title: "B.Tech in C.S.",
    subtitle: "Kakatiya Institute of Technology and Science",
    type: "education",
    description: "Undergraduate foundation in algorithms, data structures, and applied machine learning with multiple academic projects.",
    location: "Warangal, India",
    links: [{ label: "Institute", href: "https://www.kitsw.ac.in/", external: true, type: "github" }],
    tags: ["CS", "Algorithms"],
    ply: 2,
    glyph: "",
    note: "Book move. Four years of fundamentals: algorithms, data structures, and the first taste of machine learning.",
  },
  {
    id: "intern-cv",
    date: "Jan 2021 – Aug 2021",
    title: "Computer Vision Intern",
    subtitle: "KITSW",
    type: "internship",
    description: "Research on deep learning-based image augmentation techniques, achieving 98.57% accuracy on MNIST dataset.",
    location: "Warangal, India",
    links: [{ label: "Research Paper", href: "https://ieeexplore.ieee.org/abstract/document/9633781", external: true, type: "paper" }],
    tags: ["Computer Vision", "Deep Learning"],
    ply: 8,
    glyph: "!?",
    note: "An unusual move for a second-year student: a research internship that ended in an IEEE paper on image augmentation.",
  },
  {
    id: "intern-datascience",
    date: "May 2022 – July 2022",
    title: "Data Science Intern",
    subtitle: "3 CORTEX Technologies",
    type: "internship",
    description: "Applied innovative AI optimization techniques to solve complex challenges, improving project outcomes by 75%.",
    location: "Hyderabad, India",
    links: [{ label: "Certificate", href: "https://drive.google.com/file/d/1qqD4HORaCGZl-lVK8cSJR7yiPDujcr9H/view?usp=drive_link", external: true, type: "certificate" }],
    tags: ["AI Optimization", "Data Visualization"],
    ply: 14,
    glyph: "!",
    note: "Development in the centre: first industry work, applying optimisation and visualisation to real problems.",
  },
  {
    id: "intern-ai",
    date: "Feb 2023 – Jun 2023",
    title: "AI Research Intern",
    subtitle: "KITSW",
    type: "internship",
    description: "Optimized tokenization in multilingual LMs, reducing token usage by 75% and improving response speed with transliteration.",
    location: "Warangal, India",
    links: [{ label: "Research Paper", href: "http://proceeding.conferenceworld.in/ICIIRS-2023/10.pdf", external: true, type: "paper" }],
    tags: ["NLP", "Tokenization"],
    ply: 20,
    glyph: "!",
    note: "Castling long: committing to language models. Tokenisation work for multilingual GPT, published at ICIIRS-23.",
  },
  {
    id: "intern-ml",
    date: "Mar 2023 – Jul 2023",
    title: "ML Research Intern",
    subtitle: "KITSW",
    type: "internship",
    description: "Built ML pipeline for fraud detection achieving 78% accuracy and 81% AUC using ensemble methods.",
    location: "Warangal, India",
    links: [{ label: "Research Paper", href: "http://proceeding.conferenceworld.in/ICIIRS-2023/13.pdf", external: true, type: "paper" }],
    tags: ["ML", "Fraud Detection"],
    ply: 28,
    glyph: "!?",
    note: "A pawn storm on the kingside: a second paper in the same semester, this one on insurance-fraud detection.",
  },
  {
    id: "edu-ms",
    date: "Aug 2023 – Dec 2024",
    title: "Masters in UB",
    subtitle: "Artificial Intelligence",
    type: "education",
    description: "Advanced studies in AI with focus on machine learning, deep learning, NLP, and computer vision.",
    location: "Buffalo, NY",
    links: [
      { label: "GitHub Portfolio", href: "https://github.com/swethareddyganta", external: true, type: "github" },
      { label: "University", href: "https://www.buffalo.edu/", external: true, type: "github" },
    ],
    tags: ["AI", "ML", "NLP", "CV"],
    ply: 38,
    glyph: "!!",
    note: "The decisive manoeuvre: a Master's in Artificial Intelligence at the University at Buffalo, half a world from home.",
  },
  {
    id: "exp-arrant",
    date: "Apr 2025 – Nov 2025",
    title: "Software Engineer I",
    subtitle: "Arrant Tech",
    type: "experience",
    description: "Cleanroom HVAC compliance platform (Next.js/TypeScript, Django) that cut manual engineering effort by 30%; Workday implementation with Azure DevOps CI/CD; Python NLP identity matching and RAG pipelines in Workday Extend.",
    location: "Coppell, TX",
    links: [
      { label: "LifeConnect", href: "https://lifeconnect-74hf.vercel.app/", external: true, type: "github" },
      { label: "Cloud Certifications", href: "https://drive.google.com/file/d/1dLnp62n5CxCiODr-ROa9OLU4Au-RIb4-/view?usp=sharing", external: true, type: "certificate" },
    ],
    tags: ["Next.js", "Django", "RAG", "Workday"],
    ply: 52,
    glyph: "!",
    note: "Winning material: first full-time role, shipping a compliance platform, a Workday rollout and RAG pipelines in seven months.",
  },
  {
    id: "exp-walmart",
    date: "Nov 2025 – Present",
    title: "Full Stack Software Developer",
    subtitle: "Walmart Global Tech",
    type: "experience",
    description: "Assessment platform on Java/Spring Boot and Next.js that replaced a manual process across 4,500 applications; multi-agent incident root-cause analysis on Google ADK and A2A; RAG policy-search MCP server with hybrid retrieval.",
    location: "Irving, TX (Remote)",
    isCurrent: true,
    links: [{ label: "Walmart Global Tech", href: "https://tech.walmart.com/", external: true, type: "github" }],
    tags: ["Spring Boot", "Next.js", "Agents", "MCP"],
    ply: 72,
    glyph: "!!",
    note: "Checkmate. Walmart Global Tech: a platform that replaced a 3–4 month manual cycle with two minutes, and agents in production.",
  },
]
