export default function SearchBar({ value, onChange }) {
  return (
    <div style={{ display:'flex', gap:12, marginBottom:28 }}>
      <div style={{ flex:1, position:'relative' }}>
        <span style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', fontSize:16, pointerEvents:'none' }}>🔍</span>
        <input
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder="Поиск по предметам или преподавателям..."
          style={{ width:'100%', padding:'12px 16px 12px 44px', border:'1px solid #e5e7eb', borderRadius:10, fontFamily:"'Onest',sans-serif", fontSize:14, background:'#fff', color:'#1a1a1a', outline:'none' }}
        />
      </div>
      {['⚙️ Фильтры','↕️ Сортировка'].map(lbl => (
        <button key={lbl} style={{ display:'flex', alignItems:'center', gap:8, padding:'12px 20px', border:'1px solid #e5e7eb', borderRadius:10, background:'#fff', fontSize:14, fontWeight:500, color:'#6b7280' }}>
          {lbl}
        </button>
      ))}
    </div>
  )
}
