import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import IconicProjectCarousel from "@/components/iconic-project-carousel"

export default function Projects() {
  return (
    <main className="min-h-screen bg-black text-white pt-24">
      {/* Header */}
      <section className="section pt-8 pb-6">
        <div className="container-xl">
          <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
          <div className="max-w-4xl mb-4">
            <div className="inline-block text-sm font-medium text-purple-400 mb-4 px-3 py-1 bg-purple-400/10 rounded-full">
              Projects
            </div>
            <h1 className="headline">
              <span className="gradient-text">My Projects</span>
            </h1>
            <p className="subheadline">
              Exploring the intersection of AI, Machine Learning, and real-world applications
            </p>
          </div>
        </div>
      </section>

      <IconicProjectCarousel />

      {/* Contact Section */}
      <section className="section gradient-bg">
        <div className="container-xl">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="headline">Interested in Collaboration?</h2>
            <p className="subheadline mx-auto mb-10">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            <Link href="mailto:swethaganta0408@gmail.com" className="button-primary">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-gray-800">
        <div className="container-xl">
          <div className="flex flex-col items-center">
            <div className="mb-6">
              <Link href="/" className="text-lg font-medium text-white">
                SRG
              </Link>
            </div>
            <div className="flex space-x-8 mb-6">
              <Link href="/about" className="text-sm text-gray-400 hover:text-white transition-colors">
                About
              </Link>
              <Link href="/projects" className="text-sm text-gray-400 hover:text-white transition-colors">
                Projects
              </Link>
              <Link href="/experience" className="text-sm text-gray-400 hover:text-white transition-colors">
                Experience
              </Link>
              <Link href="https://drive.google.com/file/d/1MBG8PCtxF8FQmJgHNiP1yIC1LM-Udopk/view?usp=drivesdk" className="text-sm text-gray-400 hover:text-white transition-colors" target="_blank">
                Resume
              </Link>
            </div>
            <div className="flex space-x-6 mb-2">
              <Link href="mailto:swethaganta0408@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                <span className="text-sm">Email</span>
              </Link>
              <Link
                href="https://www.linkedin.com/in/swetha-reddy-ganta"
                className="text-gray-400 hover:text-white transition-colors"
                target="_blank"
              >
                <span className="text-sm">LinkedIn</span>
              </Link>
              <Link
                href="https://github.com/swethareddyganta"
                className="text-gray-400 hover:text-white transition-colors"
                target="_blank"
              >
                <span className="text-sm">GitHub</span>
              </Link>
            </div>
            <div className="mt-4 text-center text-sm text-gray-500">
              © {new Date().getFullYear()} Swetha Reddy Ganta. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

