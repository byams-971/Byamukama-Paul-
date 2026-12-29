import { useEffect, useState } from 'react'
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Play,
  MapPin,
  Mail,
  Building2,
  Globe,
  CheckCircle2,
  Rocket,
  Code2,
  Component,
  Boxes,
  Palette,
  Search,
  Sparkles,
  ClipboardList,
  Github,
  Linkedin,
  Instagram,
  Briefcase,
  Clock,
  PenLine,
} from 'lucide-react'

const TRYJOBORA_URL = 'https://tryjobora.com'

const socials = [
  { label: 'X', href: 'https://x.com/PaulByamukama1', Icon: XIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/byamukama-paul-172008', Icon: Linkedin },
  { label: 'GitHub', href: 'https://github.com/byams-971', Icon: Github },
  { label: 'Instagram', href: 'https://www.instagram.com/paul.fries1', Icon: Instagram },
]

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Portfolio', href: '#projects' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

const services = [
  {
    label: 'Web Development',
    Icon: Code2,
    text: 'Fast, responsive websites and web apps built with modern tools like React.',
  },
  {
    label: 'Product Building',
    Icon: Boxes,
    text: 'From first idea to a live product that people can use the same day.',
  },
  {
    label: 'UI/UX Design',
    Icon: Palette,
    text: 'Clean, simple interfaces that are easy to use on every screen.',
  },
  {
    label: 'SEO',
    Icon: Search,
    text: 'Sites built to be found - clean structure, fast pages and solid metadata.',
  },
  {
    label: 'AI Tools',
    Icon: Sparkles,
    text: 'Practical AI features that save time and make products smarter.',
  },
  {
    label: 'Project Management',
    Icon: ClipboardList,
    text: 'Clear plans, simple steps and on-time delivery for every project.',
  },
]

const skills = [
  { label: 'Web Development', Icon: Code2 },
  { label: 'React', Icon: Component },
  { label: 'Product Building', Icon: Boxes },
  { label: 'UI/UX', Icon: Palette },
  { label: 'SEO', Icon: Search },
  { label: 'AI Tools', Icon: Sparkles },
  { label: 'Project Management', Icon: ClipboardList },
]

const tryjoboraBullets = [
  'Interactive global job map + simple job list',
  'Remote roles first, plus hybrid, onsite, part-time, internships and contract roles',
  'Free account to open apply link - role stays saved while you sign up',
]

function XIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
    </svg>
  )
}

function ExternalLink({ href, className, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={className} {...props}>
      {children}
    </a>
  )
}

function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <ExternalLink href={href} className="icon-link" aria-label={`Byamukama Paul on ${label}`}>
            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
          </ExternalLink>
        </li>
      ))}
    </ul>
  )
}

function SectionHeading({ label, title, children }) {
  return (
    <>
      <p className="section-label">{label}</p>
      <h2 className="section-title mt-3">{title}</h2>
      {children}
    </>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-200 ${
        scrolled ? 'border-white/10 bg-night/85' : 'border-transparent bg-navy/60'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#home" className="text-lg font-extrabold tracking-tight text-white">
          paul<span className="text-accent">.b</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-slate-300 transition hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="mailto:paulbyams@gmail.com" className="btn-primary hidden px-5 py-2.5 md:inline-flex">
            Contact Me
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 bg-night md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-3 text-base font-medium text-slate-200 transition hover:bg-white/5 hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="mailto:paulbyams@gmail.com"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Contact Me
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-6">
        <div className="order-1 flex flex-col justify-center pb-4 pt-12 sm:pt-16 lg:py-24">
          <SocialLinks />

          <h1 className="mt-8 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl">
            I am Byamukama Paul
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink">
            I&apos;m Paul, CTO &amp; Co-Founder at Averse and Founder of TryJobora. I build simple
            tech that solves real problems.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn-outline">
              My Portfolio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <ExternalLink href={TRYJOBORA_URL} className="btn-primary">
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Visit TryJobora
            </ExternalLink>
          </div>

          <p className="mt-8 inline-flex items-center gap-2 text-sm text-slate-400">
            <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
            Kampala, Uganda
          </p>
        </div>

        <div className="relative order-2 flex items-end justify-center lg:justify-end">
          <span
            className="pointer-events-none absolute bottom-0 left-1/2 z-0 -translate-x-1/2 select-none text-[7.5rem] font-extrabold leading-none tracking-tighter text-[#1D2449] sm:text-[10rem] lg:left-auto lg:right-0 lg:translate-x-0 lg:text-[12.5rem] xl:text-[14rem]"
            aria-hidden="true"
          >
            Paul
          </span>
          <img
            src="/paul-cutout.png"
            alt="Byamukama Paul - CTO at Averse & Founder of TryJobora"
            width="430"
            height="640"
            fetchpriority="high"
            className="relative z-10 h-[380px] w-auto object-contain object-bottom sm:h-[460px] lg:h-[600px]"
          />
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="scroll-mt-16 bg-night">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading label="Services" title="What I Can Do For You">
          <p className="mt-4 max-w-2xl text-lg text-ink">
            I help people and businesses turn ideas into simple, live products.
          </p>
        </SectionHeading>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ label, text, Icon }) => (
            <li key={label} className="card card-hover">
              <span
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent"
                aria-hidden="true"
              >
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-white">{label}</h3>
              <p className="mt-2 leading-relaxed text-ink">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function About() {
  const stats = ['CTO at Averse', 'Founder of TryJobora', 'Based in Kampala']
  return (
    <section id="about" className="scroll-mt-16 bg-night">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading label="About Me" title="About Me" />
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink">
          I am a builder from Kampala, Uganda. I am CTO &amp; Co-Founder at Averse, where I lead
          technology, information and product development. I care about simple products - if it is
          not simple, it is not finished. I love turning ideas into live products people can use the
          same day.
        </p>

        <dl className="mt-10 grid gap-4 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <div key={stat} className="card card-hover flex items-center gap-3 p-5">
              <span
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-sm font-bold text-accent"
                aria-hidden="true"
              >
                0{i + 1}
              </span>
              <dt className="sr-only">Stat {i + 1}</dt>
              <dd className="text-base font-semibold text-white">{stat}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section id="work" className="scroll-mt-16 bg-night">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading label="Work" title="Where I Work" />

        <article className="card card-hover mt-8 p-6 sm:p-10">
          <div className="flex items-start gap-4">
            <span
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-white shadow-sm"
              aria-hidden="true"
            >
              <Building2 className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-white">Averse / Averse Labs</h3>
              <p className="mt-1 text-sm font-semibold text-accent">Co-Founder &amp; CTO</p>
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink">
            We build websites, apps and digital products for businesses and startups. Simple, fast,
            and made for real people.
          </p>

          <ul className="mt-6 flex flex-col gap-3 text-base text-slate-300 sm:flex-row sm:flex-wrap sm:gap-x-8">
            <li>
              <a
                href="mailto:averselabs@gmail.com"
                className="inline-flex items-center gap-2 font-medium transition hover:text-accent"
              >
                <Mail className="h-5 w-5 text-accent" aria-hidden="true" />
                averselabs@gmail.com
              </a>
            </li>
            <li className="inline-flex items-center gap-2 font-medium">
              <MapPin className="h-5 w-5 text-accent" aria-hidden="true" />
              Kampala, Uganda
            </li>
          </ul>
        </article>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 bg-night">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading label="Portfolio" title="What I&apos;ve Built">
          <p className="mt-4 text-lg text-ink">Products I&apos;ve built from idea to launch.</p>
        </SectionHeading>

        {/* Featured project */}
        <article className="mt-10 rounded-3xl border-2 border-accent bg-panel p-6 shadow-[0_2px_4px_rgba(233,78,78,0.1),0_24px_48px_-20px_rgba(233,78,78,0.45)] transition duration-200 hover:-translate-y-1 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
              <Rocket className="h-4 w-4" aria-hidden="true" />
              Featured Project
            </span>
            <span className="text-sm font-medium text-slate-400">Founder &amp; Builder</span>
          </div>

          <h3 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <ExternalLink
              href={TRYJOBORA_URL}
              className="inline-flex items-center gap-2 transition hover:text-brand"
            >
              TryJobora
              <ArrowUpRight className="h-7 w-7 text-brand" aria-hidden="true" />
            </ExternalLink>
          </h3>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink sm:text-lg">
            TryJobora is a global job discovery platform that makes finding work simpler. Instead of
            scrolling endless lists, you explore jobs on an interactive world map or a clean list -
            remote roles first, then hybrid and onsite. Every job card shows the company, location,
            and salary when the employer publishes it, so you can tell in seconds if a role is open
            to you and worth your time.
          </p>

          <ul className="mt-6 space-y-3">
            {tryjoboraBullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3 text-slate-300">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <ExternalLink href={TRYJOBORA_URL} className="btn-primary">
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Visit TryJobora
            </ExternalLink>
          </div>

          <p className="mt-5 max-w-2xl text-sm italic leading-relaxed text-slate-400 sm:text-base">
            I built TryJobora to help job seekers, students and career changers find real
            opportunities without the noise.
          </p>
        </article>

        {/* Other projects */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="card card-hover">
            <span
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-accent ring-1 ring-white/10"
              aria-hidden="true"
            >
              <Briefcase className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-xl font-bold tracking-tight text-white">Averse</h3>
            <p className="mt-1 text-sm font-semibold text-accent">Co-Founder &amp; CTO</p>
            <p className="mt-4 leading-relaxed text-ink">
              Building websites, apps and digital products for businesses and startups.
            </p>
          </article>

          <article className="card card-hover flex flex-col items-start border-dashed bg-panel/60">
            <span
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-slate-400 ring-1 ring-white/10"
              aria-hidden="true"
            >
              <Clock className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-xl font-bold tracking-tight text-white">Coming Soon</h3>
            <p className="mt-4 leading-relaxed text-ink">
              The next product is in the works. Check back here for updates.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 bg-night">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading label="Skills" title="Skills &amp; Tools" />
        <ul className="mt-8 flex flex-wrap gap-3">
          {skills.map(({ label, Icon }) => (
            <li key={label} className="chip">
              <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Blog() {
  return (
    <section id="blog" className="scroll-mt-16 bg-night">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading label="Blog" title="Blog" />
        <article className="card card-hover mt-8 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
          <span
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent"
            aria-hidden="true"
          >
            <PenLine className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-xl font-bold tracking-tight text-white">Writing is coming soon</h3>
            <p className="mt-2 leading-relaxed text-ink">
              Notes on building products, technology and startups. Check back here for new posts.
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 bg-night">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="card p-6 sm:p-10 lg:p-12">
          <SectionHeading label="Contact" title="Let&apos;s Talk">
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink">
              Have an idea or want to work with me? Let&apos;s build it together.
            </p>
          </SectionHeading>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-night p-4">
              <Mail className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-xs font-medium uppercase tracking-wide text-slate-400">
                  Email
                </span>
                <a
                  href="mailto:paulbyams@gmail.com"
                  className="block break-all font-semibold text-white transition hover:text-accent"
                >
                  paulbyams@gmail.com
                </a>
              </span>
            </li>
            <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-night p-4">
              <MapPin className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <span className="block text-xs font-medium uppercase tracking-wide text-slate-400">
                  Location
                </span>
                <span className="block font-semibold text-white">Kampala, Uganda</span>
              </span>
            </li>
          </ul>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="mailto:paulbyams@gmail.com" className="btn-primary">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Send Email
            </a>
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B0E1E] text-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-bold text-white">
            paul<span className="text-accent">.b</span>
          </p>
          <p className="mt-2 text-sm">
            © 2026 Byamukama Paul. Founder of TryJobora. CTO at Averse.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <ExternalLink
            href={TRYJOBORA_URL}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition hover:text-blue-400"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            TryJobora
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ExternalLink>

          <ul className="flex items-center gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <ExternalLink
                  href={href}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                  aria-label={`Byamukama Paul on ${label}`}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <About />
        <Work />
        <Projects />
        <Skills />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
