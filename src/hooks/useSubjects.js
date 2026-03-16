import { useState, useMemo } from 'react'
import { SUBJECTS } from '../data/subjects'

export function useSubjects() {
  const [subjects, setSubjects] = useState(SUBJECTS)
  const [tab, setTab] = useState('all')
  const [query, setQuery] = useState('')
  const [modalId, setModalId] = useState(null)

  const toggleStar = (id) =>
    setSubjects(prev => prev.map(s => s.id === id ? { ...s, starred: !s.starred } : s))

  const filtered = useMemo(() => {
    let r = [...subjects]
    if (tab === 'fav')  r = r.filter(s => s.starred)
    if (tab === 'done') r = r.filter(s => s.done)
    if (query.trim()) {
      const q = query.toLowerCase()
      r = r.filter(s => s.name.toLowerCase().includes(q) || s.teacher.toLowerCase().includes(q))
    }
    return r
  }, [subjects, tab, query])

  const selected = modalId ? subjects.find(s => s.id === modalId) ?? null : null

  return { filtered, tab, setTab, query, setQuery, toggleStar, modalId, setModalId, selected }
}
