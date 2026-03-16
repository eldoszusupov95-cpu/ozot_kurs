import { useEffect } from 'react'
import GradeCircle, { COLOR } from './GradeCircle'

export default function Modal({ subject, onClose }) {
  useEffect(() => {
    const h = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', h); document.body.style.overflow = '' }
  }, [onClose])

  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
      style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.45)', backdropFilter:'blur(4px)', zIndex:200, display:'flex', alignItems:'center', justifyContent:'center', padding:20 }}
    >
      <div style={{ background:'#fff', borderRadius:20, maxWidth:520, width:'100%', maxHeight:'90vh', overflowY:'auto', boxShadow:'0 12px 40px rgba(0,0,0,.14)', animation:'popIn .3s cubic-bezier(.34,1.56,.64,1)' }}>
        <div style={{ background:'#1a4a2e', padding:'24px 24px 20px', borderRadius:'20px 20px 0 0', display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
          <div>
            <div style={{ fontFamily:"'Unbounded',sans-serif", fontSize:18, fontWeight:700, color:'#fff', marginBottom:6 }}>{subject.name}</div>
            <div style={{ fontSize:13, color:'rgba(255,255,255,.7)' }}>{subject.teacher} • Семестр {subject.semester}</div>
          </div>
          <button onClick={onClose} style={{ background:'rgba(255,255,255,.15)', border:'none', width:32, height:32, borderRadius:'50%', color:'#fff', fontSize:16, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>✕</button>
        </div>
        <div style={{ padding:24 }}>
          <div style={{ fontSize:11, fontWeight:700, color:'#9ca3af', textTransform:'uppercase', letterSpacing:.7, marginBottom:12 }}>📊 Итоговая статистика</div>
          <div style={{ background:'#e8f5ee', borderRadius:10, padding:'16px 20px', display:'flex', alignItems:'center', gap:16, marginBottom:24 }}>
            <GradeCircle grade={subject.grade} size={56} fontSize={20} />
            <div>
              <div style={{ fontSize:11, fontWeight:600, color:'#9ca3af', textTransform:'uppercase', letterSpacing:.7, marginBottom:4 }}>
                {subject.status === 'in-progress' ? 'Текущая оценка' : 'Итоговая оценка'}
              </div>
              <div style={{ fontSize:14, fontWeight:600, color: subject.status === 'passed' ? '#3d8b5e' : '#f07030' }}>
                {subject.status === 'passed' ? '✓ Зачтено' : '⏳ В процессе'}
              </div>
            </div>
          </div>
          <div style={{ fontSize:15, fontWeight:700, color:'#1a1a1a', marginBottom:14 }}>📋 Все оценки</div>
          {subject.all.map(g => (
            <div key={g.n} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 16px', borderLeft:`3px solid ${COLOR(subject.grade)}`, background:'#fff', borderRadius:'0 10px 10px 0', marginBottom:10, boxShadow:'0 1px 3px rgba(0,0,0,.08)' }}>
              <div>
                <div style={{ fontSize:14, fontWeight:600, color:'#1a1a1a', marginBottom:2 }}>{g.n}</div>
                <div style={{ fontSize:12, color:'#9ca3af' }}>Дата: {g.d}</div>
              </div>
              <div style={{ fontFamily:"'Unbounded',sans-serif", fontSize:20, fontWeight:700, color:'#1a4a2e' }}>{g.s}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
