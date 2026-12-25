import { motion } from 'framer-motion'
import { ArrowRight, MapPin, FolderGit2 } from 'lucide-react'
import { profile } from '../../data/portfolioConfig'
import Button from '../ui/Button'
import HeroVisual from '../ui/HeroVisual'

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-800/70 bg-[#0b1120]"
    >
      {/* Very subtle grid texture for technical polish */}
      <div
        className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Text column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-300"
            >
              <span className="h-2 w-2 rounded-full bg-blue-400" aria-hidden="true" />
              <span>{profile.availabilityNote}</span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]"
            >
              Hi, I&apos;m{' '}
              <span className="text-blue-400">{profile.name}.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-lg font-semibold text-slate-100 sm:text-xl"
            >
              {profile.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 max-w-xl text-base font-medium text-blue-300/90 sm:text-lg"
            >
              {profile.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base"
            >
              {profile.heroSubheading}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button as="a" href="#projects" size="lg">
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                View My Projects
              </Button>
              <Button as="a" href="#contact" variant="secondary" size="lg">
                Let&apos;s Work Together
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="mt-8 flex items-center gap-2 text-xs text-slate-400"
            >
              <MapPin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              <span>Based in {profile.location}</span>
            </motion.div>
          </div>

          {/* Abstract developer visual column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

