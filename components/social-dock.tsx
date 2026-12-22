import Link from "next/link"
import { Cloud, FileText, Github, GraduationCap, Linkedin, Mail } from "lucide-react"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export const RESUME_HREF = "/files/Swetha_Ganta_Resume.pdf"

export type SocialLink = {
  href: string
  label: string
  icon: ReactNode
}

export const SOCIAL_LINKS: SocialLink[] = [
  { href: "https://github.com/swethareddyganta", label: "GitHub", icon: <Github className="h-5 w-5" /> },
  { href: "https://www.linkedin.com/in/swetha-reddy-ganta", label: "LinkedIn", icon: <Linkedin className="h-5 w-5" /> },
  { href: "mailto:swethaganta0408@gmail.com", label: "Email", icon: <Mail className="h-5 w-5" /> },
  {
    href: "https://scholar.google.com/citations?user=46_UcSkAAAAJ&hl=en",
    label: "Google Scholar",
    icon: <GraduationCap className="h-5 w-5" />,
  },
  {
    href: "https://drive.google.com/file/d/1dLnp62n5CxCiODr-ROa9OLU4Au-RIb4-/view?usp=sharing",
    label: "Cloud certifications",
    icon: <Cloud className="h-5 w-5" />,
  },
  { href: RESUME_HREF, label: "Resume", icon: <FileText className="h-5 w-5" /> },
]

function linkTarget(href: string) {
  // mailto: links open the mail client; everything else opens in a new tab.
  if (href.startsWith("mailto:")) return {}
  return { target: "_blank", rel: "noreferrer" }
}

/**
 * Fixed dock on the right edge of wide viewports. Each item is a round icon
 * that grows leftwards into a capsule with its label on hover or keyboard focus.
 */
export default function SocialDock() {
  return (
    <nav
      aria-label="Profiles and contact"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex 2xl:right-6"
    >
      {SOCIAL_LINKS.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          aria-label={item.label}
          title={item.label}
          {...linkTarget(item.href)}
          className="group flex h-11 items-center rounded-full border border-gray-800 bg-black/70 text-white/80 shadow-lg backdrop-blur-md transition-colors duration-300 hover:border-purple-500/60 hover:bg-black/85 hover:text-white focus-visible:border-purple-500/60 focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/50"
        >
          <span className="max-w-0 overflow-hidden whitespace-nowrap pl-0 text-sm font-medium opacity-0 transition-[max-width,padding,opacity] duration-300 ease-out group-hover:max-w-[12rem] group-hover:pl-4 group-hover:opacity-100 group-focus-visible:max-w-[12rem] group-focus-visible:pl-4 group-focus-visible:opacity-100">
            {item.label}
          </span>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center">{item.icon}</span>
        </Link>
      ))}
    </nav>
  )
}

/** The same links as an inline row, for viewports where the fixed dock would cover content. */
export function SocialRow({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center justify-center gap-2.5", className)}>
      {SOCIAL_LINKS.map((item) => (
        <li key={item.label}>
          <Link
            href={item.href}
            {...linkTarget(item.href)}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-gray-800 bg-white/5 px-3.5 text-sm font-medium text-white/85 transition-colors hover:border-gray-700 hover:bg-white/10 hover:text-white"
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
