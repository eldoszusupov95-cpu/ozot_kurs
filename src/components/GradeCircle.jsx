const COLOR = g => g>=4.7?'#3d8b5e':g>=4.2?'#5aab7a':g>=3.5?'#f07030':'#ff8c4a'

export default function GradeCircle({ grade, size = 52, fontSize = 17 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius:'50%',
      background: COLOR(grade),
      display:'flex', alignItems:'center', justifyContent:'center',
      fontFamily:"'Unbounded',sans-serif", fontSize, fontWeight:700,
      color:'#fff', flexShrink:0,
    }}>
      {grade}
    </div>
  )
}

export { COLOR }
