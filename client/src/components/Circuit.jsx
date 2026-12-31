import './circuit.css'

const symbols = {
  gift: 'M-16 -5h32v7h-32zM-13 2v13h26V2M0 15V-5C-20-5-9-23 0-5C9-23 20-5 0-5',
  camera: 'M-18 -8h9l4-5h10l4 5h9v21h-36zM7 2a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
  network: 'M0-9v9m-12 7 12-7 12 7M4-13a4 4 0 1 1-8 0 4 4 0 1 1 8 0M-8 10a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 10a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  chart: 'M-16-14v28h32M-11 5l8-9 6 5 12-13m-7 0h7v7',
  gym: 'M-9 0H9M-15-10h6v20h-6zM9-10h6v20H9zM-19 0h4m30 0h4',
  code: 'M-9-8l-9 8 9 8M9-8l9 8-9 8M4-14l-8 28',
}

export default function Circuit({ symbol, tags }) {
  return (
    <svg className="circuit" viewBox="0 0 340 100" aria-hidden="true">
      {[0,1].map(i => <g key={i} transform={i ? 'translate(340 0) scale(-1 1)' : undefined}>
        <path d="M0 50H139M20 23H94L113 42H139M20 77H94L113 58H139"/>
        <path className="pulse" d="M20 23H94L113 42H139M20 77H94L113 58H139"/>
        <circle cx="20" cy="23" r="3"/><circle cx="20" cy="77" r="3"/>
      </g>)}
      <g className="rotor">
        <circle cx="170" cy="50" r="39" strokeDasharray="1 5" />
        <circle cx="170" cy="50" r="34" strokeDasharray="39 14.4" />
      </g>
      <path className="glyph" transform="translate(170 50)" d={symbols[symbol]}/>
      <text x="59" y="54">{tags[0]}</text>
      <text x="281" y="54">{tags[1] || 'Website'}</text>
    </svg>
  )
}
