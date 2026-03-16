const STATS = [
  { label:'Средний балл',    value:'4.3', sub:'GPA за семестр' },
  { label:'Всего предметов', value:'6',   sub:'Осенний семестр 2024' },
  { label:'Сдано',           value:'5',   sub:'83% успеваемость' },
  { label:'В процессе',      value:'1',   sub:'Осталось до конца семестра' },
]

export default function StatsBar() {
  const grid = { display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16, marginBottom:28 }
  const card = { background:'#fff', border:'1px solid #e5e7eb', borderRadius:16, padding:'20px 24px', boxShadow:'0 1px 3px rgba(0,0,0,.08)' }
  return (
    <div style={grid}>
      {STATS.map(st => (
        <div key={st.label} style={card}>
          <div style={{ fontSize:11, fontWeight:600, color:'#9ca3af', textTransform:'uppercase', letterSpacing:.8, marginBottom:8 }}>{st.label}</div>
          <div style={{ fontFamily:"'Unbounded',sans-serif", fontSize:32, fontWeight:700, color:'#1a4a2e', lineHeight:1, marginBottom:6 }}>{st.value}</div>
          <div style={{ fontSize:12, color:'#9ca3af' }}>{st.sub}</div>
        </div>
      ))}
    </div>
  )
}
