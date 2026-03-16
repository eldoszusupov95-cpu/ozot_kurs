import SubjectCard from './SubjectCard'

export default function SubjectGrid({ subjects, onOpen, onToggleStar }) {
  if (subjects.length === 0) {
    return (
      <div style={{ gridColumn:'1/-1', textAlign:'center', padding:'60px 20px', color:'#9ca3af', fontSize:15 }}>
        Предметы не найдены
      </div>
    )
  }
  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }}>
      {subjects.map((s, i) => (
        <SubjectCard key={s.id} subject={s} index={i} onOpen={onOpen} onToggleStar={onToggleStar} />
      ))}
    </div>
  )
}
