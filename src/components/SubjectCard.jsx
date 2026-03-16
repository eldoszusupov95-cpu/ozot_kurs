import GradeCircle from './GradeCircle'

export default function SubjectCard({ subject, index, onOpen, onToggleStar }) {
  return (
    <div
      onClick={() => onOpen(subject.id)}
      style={{
        background:'#fff', border:'1px solid #e5e7eb', borderRadius:16,
        overflow:'hidden', boxShadow:'0 1px 3px rgba(0,0,0,.08)',
        cursor:'pointer', transition:'box-shadow .25s,transform .25s',
        animation:'fadeUp .4s ease both', animationDelay:`${index * .06}s`,
      }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow='0 12px 40px rgba(0,0,0,.14)'; e.currentTarget.style.transform='translateY(-4px)' }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow='0 1px 3px rgba(0,0,0,.08)'; e.currentTarget.style.transform='translateY(0)' }}
    >
      <div style={{ background:'#1a4a2e', padding:'20px 20px 18px' }}>
        <div style={{ fontFamily:"'Unbounded',sans-serif", fontSize:14, fontWeight:600, color:'#fff', lineHeight:1.35, marginBottom:8 }}>{subject.name}</div>
        <div style={{ fontSize:12, color:'rgba(255,255,255,.7)' }}>🏫 {subject.teacher}</div>
      </div>
      <div style={{ padding:'16px 20px 20px' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
          <span style={{ fontSize:12, color:'#9ca3af' }}>Семестр {subject.semester}</span>
          <button
            onClick={e => { e.stopPropagation(); onToggleStar(subject.id) }}
            style={{ background:'none', border:'none', fontSize:18, color: subject.starred ? '#f5a623' : '#9ca3af', cursor:'pointer', padding:0, lineHeight:1 }}
          >
            {subject.starred ? '★' : '☆'}
          </button>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:14 }}>
          <GradeCircle grade={subject.grade} />
          <div>
            <div style={{ fontSize:10, fontWeight:600, textTransform:'uppercase', letterSpacing:.7, color:'#9ca3af', marginBottom:3 }}>
              {subject.status === 'in-progress' ? 'Текущая оценка' : 'Итоговая оценка'}
            </div>
            <div style={{ fontSize:13, fontWeight:600, color: subject.status === 'passed' ? '#3d8b5e' : '#f07030' }}>
              {subject.status === 'passed' ? '✓ Зачтено' : '⏳ В процессе'}
            </div>
          </div>
        </div>
        <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
          {subject.scores.map(sc => (
            <div key={sc.l} style={{ display:'flex', alignItems:'center', gap:4, fontSize:12, color:'#6b7280', background:'#e8f5ee', borderRadius:6, padding:'3px 8px' }}>
              {sc.i} {sc.l}: <strong style={{ color:'#1a4a2e', marginLeft:2 }}>{sc.v}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
