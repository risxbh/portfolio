import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { FaLinkedinIn } from 'react-icons/fa6'
import { LuCheck, LuCopy, LuDownload, LuMail } from 'react-icons/lu'
import { SiGithub } from 'react-icons/si'
import { profile } from '../data'
import { Footer } from './Footer'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title" data-nav="contact">
      <span className="contact-glow g1" aria-hidden /><span className="contact-glow g2" aria-hidden />
      <div className="contact-inner">
        <h2 id="contact-title">I'm interviewing now. Email is the fastest way to reach me.</h2>

        <button type="button" className="email" onClick={copy} aria-describedby="copy-status">
          <span className="email-text">{profile.email}</span>
          <span className="email-hint">{copied ? <LuCheck aria-hidden /> : <LuCopy aria-hidden />} Click to copy</span>
        </button>
        <div id="copy-status" className="copy-status" role="status">
          <AnimatePresence>
            {copied && (
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                Email address copied
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <ul className="contact-links">
          <li><a href={`mailto:${profile.email}`}><LuMail aria-hidden /> Write an email</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><FaLinkedinIn aria-hidden /> LinkedIn</a></li>
          <li><a href={profile.github} target="_blank" rel="noreferrer"><SiGithub aria-hidden /> GitHub</a></li>
          <li><a href={profile.resume} download><LuDownload aria-hidden /> Download résumé (PDF)</a></li>
        </ul>
      </div>

      <Footer />
    </section>
  )
}
