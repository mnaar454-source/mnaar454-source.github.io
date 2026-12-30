import { useEffect, useState } from 'react'
import { profile } from '../data/profile.js'

const repo = (name, language, description) => ({
  name, language, description, html_url: `${profile.github}/${name}`,
})

// Shown while loading, or if the API is unreachable or rate-limited.
const fallback = [
  repo('kidney-disease-app', 'Jupyter Notebook', 'Kidney disease detection from CT images using InceptionV3 and Streamlit'),
  repo('Student_Marks_Prediction', 'Jupyter Notebook', "Machine learning project that predicts students' mathematics scores"),
  repo('phishing-website-detection', 'Jupyter Notebook', 'Phishing website detection with machine learning'),
  repo('NGO-AWARENESS-WEBPAGE', 'HTML', 'NGO awareness webpage'),
  repo('mnaar454-source', null, 'GitHub profile README'),
]

export function useGitHubRepos() {
  const [state, setState] = useState({ repos: fallback, live: false })

  useEffect(() => {
    const ctrl = new AbortController()
    fetch(`https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=100`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => {
        const own = data.filter((r) => !r.fork)
        if (!own.length) return
        const described = own.map((r) => ({
          ...r,
          description: r.description || fallback.find((f) => f.name === r.name)?.description,
        }))
        setState({ repos: described, live: true })
      })
      .catch(() => {})
    return () => ctrl.abort()
  }, [])

  return state
}
