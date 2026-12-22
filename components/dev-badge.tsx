/**
 * Small fixed label shown only on the dev deployment (NEXT_PUBLIC_SITE_ENV=dev),
 * so a reviewer always knows they are looking at staging, not production.
 */
export const IS_DEV_SITE = process.env.NEXT_PUBLIC_SITE_ENV === "dev"

export default function DevBadge() {
  if (!IS_DEV_SITE) return null
  const sha = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7)
  return (
    <div
      role="status"
      className="pointer-events-none fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-gray-800 bg-black/70 px-3 py-1.5 font-mono text-[11px] tracking-wide text-white/80 shadow-lg backdrop-blur-md"
    >
      <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" aria-hidden />
      dev preview{sha ? ` · ${sha}` : ""}
    </div>
  )
}
