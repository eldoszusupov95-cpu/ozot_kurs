export default function Header() {
  const s = {
    hdr: { background:'#fff', borderBottom:'1px solid #e5e7eb', padding:'0 40px', height:72, display:'flex', alignItems:'center', justifyContent:'space-between', position:'sticky', top:0, zIndex:100, boxShadow:'0 1px 3px rgba(0,0,0,.08)' },
    logo: { display:'flex', alignItems:'center', gap:14 },
    icon: { width:44, height:44, background:'#1a4a2e', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Unbounded',sans-serif", fontSize:18, fontWeight:700, color:'#fff' },
    h1: { fontFamily:"'Unbounded',sans-serif", fontSize:18, fontWeight:700, color:'#1a1a1a', lineHeight:1.2 },
    sub: { fontSize:12, color:'#9ca3af' },
    pill: { display:'flex', alignItems:'center', gap:12, background:'#fafaf7', border:'1px solid #e5e7eb', borderRadius:50, padding:'6px 16px 6px 6px' },
    av: { width:36, height:36, background:'#f07030', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:13, color:'#fff' },
    uname: { fontSize:14, fontWeight:600, color:'#1a1a1a', lineHeight:1.2 },
    urole: { fontSize:12, color:'#9ca3af' },
  }
  return (
    <header style={s.hdr}>
      <div style={s.logo}>
        <div style={s.icon}>У</div>
        <div>
          <div style={s.h1}>UniGrade</div>
          <div style={s.sub}>Система управления успеваемостью</div>
        </div>
      </div>
      <div style={s.pill}>
        <div style={s.av}>ИП</div>
        <div>
          <div style={s.uname}>Иванов Петр</div>
          <div style={s.urole}>Студент • Группа CS-401</div>
        </div>
      </div>
    </header>
  )
}
