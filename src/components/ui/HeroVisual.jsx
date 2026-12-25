import { Smartphone, Globe, Database, GitBranch } from 'lucide-react'

/**
 * Clean, abstract code-workspace illustration for the Hero section.
 * Intentionally avoids fake photography while visually reflecting
 * Hari Krishnan's Flutter, React, REST API, and database stack.
 */
export default function HeroVisual() {
  return (
    <div
      className="relative mx-auto w-full max-w-lg"
      role="img"
      aria-label="Illustration of a software developer code editor showing mobile, web, and REST API configuration"
    >
      {/* Subtle outer frame glow (very restrained) */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-blue-500/[0.06] blur-2xl"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0f172a] shadow-2xl shadow-slate-950/60">
        {/* Editor top bar */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/80 px-4 py-3">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          </div>
          <span className="font-mono text-xs text-slate-400">developer_profile.dart</span>
          <span className="rounded border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] text-blue-300">
            Active
          </span>
        </div>

        {/* Code snippet body */}
        <div className="p-5 font-mono text-[12.5px] leading-relaxed sm:text-[13px]" aria-hidden="true">
          <div className="text-slate-500">{'// Building practical software solutions'}</div>
          <div className="mt-2">
            <span className="text-violet-400">class</span>{' '}
            <span className="text-blue-300">Developer</span> {'{'}
          </div>
          <div className="pl-4">
            <span className="text-slate-400">final</span> name ={' '}
            <span className="text-emerald-300">&apos;Hari Krishnan&apos;</span>;
          </div>
          <div className="pl-4">
            <span className="text-slate-400">final</span> role ={' '}
            <span className="text-emerald-300">&apos;Junior Freelance Developer&apos;</span>;
          </div>
          <div className="pl-4">
            <span className="text-slate-400">final</span> location ={' '}
            <span className="text-emerald-300">&apos;Chennai, India&apos;</span>;
          </div>
          <div className="mt-2 pl-4">
            <span className="text-slate-400">final</span> focus = [
          </div>
          <div className="pl-8 text-blue-200">&apos;Flutter &amp; Dart Apps&apos;,</div>
          <div className="pl-8 text-blue-200">&apos;React.js Web Solutions&apos;,</div>
          <div className="pl-8 text-blue-200">&apos;REST API Integration&apos;,</div>
          <div className="pl-8 text-blue-200">&apos;MySQL &amp; Java Basics&apos;,</div>
          <div className="pl-4">];</div>
          <div>{'}'}</div>
        </div>

        {/* Subtle stack summary strip */}
        <div className="grid grid-cols-2 gap-px border-t border-slate-800 bg-slate-800/80 sm:grid-cols-4">
          <div className="flex items-center justify-center gap-1.5 bg-[#0d1425] px-2 py-3 text-xs text-slate-300">
            <Smartphone className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            <span>Mobile</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 bg-[#0d1425] px-2 py-3 text-xs text-slate-300">
            <Globe className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            <span>Web</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 bg-[#0d1425] px-2 py-3 text-xs text-slate-300">
            <Database className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            <span>SQL</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 bg-[#0d1425] px-2 py-3 text-xs text-slate-300">
            <GitBranch className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            <span>Git</span>
          </div>
        </div>
      </div>
    </div>
  )
}

