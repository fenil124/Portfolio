import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Heart } from 'lucide-react'
import { personal } from '../../data/portfolioData'

const socials = [
  { href: personal.github,   label: 'GitHub',   Icon: Github,   external: true },
  { href: personal.linkedin, label: 'LinkedIn',  Icon: Linkedin, external: true },
  { href: `mailto:${personal.email}`, label: 'Email', Icon: Mail },
]

const quickLinks = ['About', 'Skills', 'Projects', 'Experience', 'Contact']

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/5 bg-white/[0.02]" aria-label="Site footer">
      <div className="container-max py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-secondary font-bold text-bg text-sm shadow-neon-blue">
                {personal.initials}
              </div>
              <div>
                <p className="font-bold text-white">{personal.name}</p>
                <p className="text-xs text-muted">{personal.role}</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-7 text-muted">
              Passionate about building modern, accessible web experiences with React and Tailwind CSS.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted">Navigation</h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    onClick={(e) => { e.preventDefault(); document.querySelector(`#${link.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' }) }}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & socials */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted">Connect</h3>
            <p className="mb-4 text-sm text-muted">{personal.email}</p>
            <div className="flex gap-3">
              {socials.map(({ href, label, Icon, external }) => (
                <motion.a
                  key={label}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl glass text-muted transition-colors hover:text-accent hover:border-accent/30"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-zinc-600">
            © {year} {personal.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-zinc-600">
            Built with{' '}
            <Heart size={12} className="text-rose-500 fill-rose-500" />
            {' '}using React, Vite & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
