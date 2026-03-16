const TABS = [['all','Все предметы'],['fav','Избранное'],['done','Завершённые']]

export default function Tabs({ active, onChange }) {
  return (
    <div style={{ display:'flex', gap:4, marginBottom:28, borderBottom:'2px solid #e5e7eb' }}>
      {TABS.map(([k, l]) => (
        <button key={k} onClick={() => onChange(k)} style={{
          background:'none', border:'none', padding:'10px 20px',
          fontFamily:"'Onest',sans-serif", fontSize:15,
          fontWeight: active === k ? 600 : 500,
          color: active === k ? '#1a4a2e' : '#9ca3af',
          borderBottom: `2px solid ${active === k ? '#1a4a2e' : 'transparent'}`,
          marginBottom:-2, cursor:'pointer',
        }}>
          {l}
        </button>
      ))}
    </div>
  )
}
