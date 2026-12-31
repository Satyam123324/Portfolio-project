import { useState } from 'react'
import './stack.css'

const layers = [
  ['React', 'UI', 'The form sends a JSON message to POST /api/contact.'],
  ['Express', 'API', 'The server checks the email, field types and length limits.'],
  ['MongoDB', 'DB', 'Mongoose saves the message. The API returns 201 Created.'],
]

function Chip({ index }) {
  return (
    <g transform={`translate(0 ${index * 63})`}>
      <g className="board" style={{ animationDelay: `${index * -.6}s` }}>
        <path d="M24 63v11l112 55 112-55V63L136 13Z" fill="#10373c" />
        <path d="M24 63 136 8l112 55-112 55Z" fill="url(#glass)" />
        <path d="M43 63 136 18l93 45-93 45Z" opacity=".4" strokeDasharray="3 4"/>
        <path d="M64 55l26 13h24m94 3-26-13h-24M105 42l17 9m45 33-17-9" />
        <path d="m136 42 43 21-43 21-43-21Z" fill="#092129"/>
        <text x="136" y="68">{layers[index][1]}</text>
        {[0,1,2].map(n => <circle key={n} cx={43+n*9} cy={78+n*4.4} r="2" fill="currentColor"/>)}
      </g>
    </g>
  )
}

export default function Stack() {
  const [open, setOpen] = useState(false)
  const [active, select] = useState(0)
  return <>
    <svg className="atom" viewBox="-50 -50 100 100" aria-hidden="true">
      <circle r="7" fill="currentColor"/>
      {[0,60,120].map(angle => <g key={angle} transform={`rotate(${angle})`}>
        <ellipse rx="43" ry="16" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle className="electron" r="3" fill="white" style={{ animationDelay: `-${angle/50}s` }}/>
      </g>)}
    </svg>
    <button className="stackSwitch" aria-expanded={open} onClick={() => setOpen(!open)}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        {[0,5,10].map(y => <path key={y} transform={`translate(0 ${y})`} d="M2 7 12 2 22 7 12 12Z" fill="#102629"/>)}
      </svg>
      {open ? 'Show photo' : 'Explore stack'}
    </button>
    {open && <div className="stackView">
      <strong>Contact form architecture</strong>
      <svg className="diagram" viewBox="0 0 272 264" fill="none" stroke="currentColor" aria-hidden="true">
        <defs><linearGradient id="glass" x2="1" y2="1"><stop stopColor="#2b776c"/><stop offset="1" stopColor="#0c2237"/></linearGradient></defs>
        {[2,1,0].map(i => <g key={i} opacity={active === i ? 1 : .56}><Chip index={i}/></g>)}
        <path className="signal" d="M136 88v38m0 25v38" strokeWidth="3" strokeLinecap="round"/>
      </svg>
      <div className="layers">{layers.map(([name], i) => <button key={name} aria-pressed={i===active} onClick={() => select(i)}>{name}</button>)}</div>
      <p aria-live="polite">{layers[active][2]}</p>
    </div>}
  </>
}
