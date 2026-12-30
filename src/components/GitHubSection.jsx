import { BookOpen, Folder, Github } from 'lucide-react'
import { profile } from '../data/profile.js'
import { useGitHubRepos } from '../hooks/useGitHubRepos.js'
import { Ext, Reveal, Section } from './ui.jsx'

export default function GitHubSection() {
  const { repos, live } = useGitHubRepos()
  return (
    <Section id="github" eyebrow="GitHub" title="My repositories"
      intro={live ? 'Loaded live from the GitHub API.' : 'A saved list of my public repositories.'}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {repos.map((r, i) => (
          <Reveal key={r.name} delay={(i % 3) * 0.08} className="glass flex flex-col rounded-2xl p-5">
            <h3 className="flex gap-2 font-mono text-sm break-all"><Folder size={17} className="shrink-0 text-violet" />{r.name}</h3>
            <p className="mt-3 flex-1 text-sm text-mist">{r.description || 'No description yet.'}</p>
            <p className="mt-4 text-xs text-azure">{r.language || 'Documentation'}</p>
            <div className="mt-3 flex gap-4 text-sm">
              <Ext href={r.html_url} className="inline-flex items-center gap-1 hover:text-violet"><Github size={14} /> Repository</Ext>
              <Ext href={`${r.html_url}#readme`} className="inline-flex items-center gap-1 hover:text-violet"><BookOpen size={14} /> README</Ext>
            </div>
          </Reveal>
        ))}
      </div>
      <Ext href={profile.github} className="btn btn-ghost mt-8"><Github size={16} /> Visit my GitHub profile</Ext>
    </Section>
  )
}
