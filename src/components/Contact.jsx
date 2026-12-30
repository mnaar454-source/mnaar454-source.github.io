import { useState } from 'react'
import { Github, Linkedin, Link2, Mail, Send } from 'lucide-react'
import { profile } from '../data/profile.js'
import { Ext, Reveal, Section } from './ui.jsx'

const field = 'mt-1 w-full rounded-xl border border-white/10 bg-ink/60 px-4 py-3 text-sm outline-none focus:border-violet'

export default function Contact() {
  const [status, setStatus] = useState('')

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const text = `${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`
    try {
      if (profile.formEndpoint) {
        setStatus('Sending…')
        const res = await fetch(profile.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        if (!res.ok) throw new Error()
        form.reset()
        setStatus('Message sent. Thank you!')
      } else if (profile.email) {
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry')}&body=${encodeURIComponent(text)}`
        setStatus('Opening your email app…')
      } else {
        await navigator.clipboard.writeText(text)
        setStatus('Direct sending is not set up yet. Your message was copied so you can paste it elsewhere.')
      }
    } catch {
      setStatus('That did not work. Please reach me through GitHub instead.')
    }
  }

  const links = [
    profile.email && { icon: Mail, label: profile.email, url: `mailto:${profile.email}` },
    { icon: Github, label: profile.githubUser, url: profile.github },
    profile.linkedin && { icon: Linkedin, label: 'LinkedIn', url: profile.linkedin },
    ...profile.socials.map((s) => ({ icon: Link2, ...s })),
  ].filter(Boolean)

  return (
    <Section id="contact" eyebrow="Contact" title="Have an Idea? Let's Build Something Together.">
      <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <Reveal className="space-y-3">
          {links.map(({ icon: Icon, label, url }) => (
            <Ext key={url} href={url} className="glass flex items-center gap-3 rounded-2xl p-4 hover:border-violet/50">
              <Icon size={18} className="text-violet" /><span className="break-all">{label}</span>
            </Ext>
          ))}
        </Reveal>
        <Reveal>
          <form onSubmit={submit} className="glass grid gap-4 rounded-3xl p-6 sm:grid-cols-2">
            <label className="text-sm">Name<input name="name" required className={field} /></label>
            <label className="text-sm">Your email<input name="email" type="email" required className={field} /></label>
            <label className="text-sm sm:col-span-2">Message<textarea name="message" rows="5" required className={field} /></label>
            <button className="btn btn-primary justify-self-start"><Send size={16} /> Send message</button>
            <p role="status" className="self-center text-sm text-mist">{status}</p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
