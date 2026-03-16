import { useSubjects } from './hooks/useSubjects'
import Header from './components/Header'
import StatsBar from './components/StatsBar'
import Tabs from './components/Tabs'
import SearchBar from './components/SearchBar'
import SubjectGrid from './components/SubjectGrid'
import Modal from './components/Modal'
import Footer from './components/Footer'

export default function App() {
  const { filtered, tab, setTab, query, setQuery, toggleStar, modalId, setModalId, selected } = useSubjects()

  return (
    <>
      <Header />
      <main style={{ maxWidth:1160, margin:'0 auto', padding:'32px 40px 60px' }}>
        <Tabs active={tab} onChange={setTab} />
        <StatsBar />
        <SearchBar value={query} onChange={setQuery} />
        <SubjectGrid subjects={filtered} onOpen={setModalId} onToggleStar={toggleStar} />
      </main>
      <Footer />
      {modalId && selected && <Modal subject={selected} onClose={() => setModalId(null)} />}
    </>
  )
}
