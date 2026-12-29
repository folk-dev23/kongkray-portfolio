type Kind = 'network' | 'auth' | 'inventory'

export default function ProjectVisual({ kind }: { kind: Kind }) {
  return <svg className="diagram" viewBox="0 0 480 230" role="img" aria-label={
    kind === 'network' ? 'Protocol communication with Node.js' :
    kind === 'auth' ? 'Client, authentication API and database' : 'Inventory records and stock updates'
  }>
    <defs>
      <marker id={'arrow-' + kind} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M0 0 10 5 0 10z" fill="#9b7944" />
      </marker>
    </defs>
    {kind === 'network' && <>
      <g className="diagram-lines" fill="none" stroke="#9b7944" strokeWidth="1.6">
        <path d="M163 54H215Q229 54 229 68V103Q229 115 243 115H297" markerEnd="url(#arrow-network)" />
        <path d="M163 115H297" markerEnd="url(#arrow-network)" />
        <path d="M163 176H215Q229 176 229 162V127Q229 115 243 115" />
      </g>
      {[['TCP / UDP', 34], ['HTTP / TLS', 95], ['WebSocket', 156]].map(([label, y]) => <g key={label}>
        <rect x="34" y={Number(y)} width="129" height="40" rx="6" className="diagram-box" />
        <text x="98.5" y={Number(y) + 25} textAnchor="middle">{label}</text>
      </g>)}
      <rect x="300" y="76" width="145" height="78" rx="8" className="diagram-focus" />
      <path d="m320 102 8-5 8 5v10l-8 5-8-5z" fill="none" stroke="#6c5835" strokeWidth="1.6" />
      <text x="349" y="112" className="diagram-strong">Node.js</text>
      <text x="372" y="136" textAnchor="middle" className="diagram-small">Runtime</text>
    </>}
    {kind === 'auth' && <>
      <g fill="none" stroke="#9b7944" strokeWidth="1.6" markerEnd="url(#arrow-auth)">
        <path d="M133 105H178" /><path d="M300 105H344" />
      </g>
      <rect x="20" y="75" width="113" height="60" rx="7" className="diagram-box" />
      <rect x="180" y="65" width="120" height="80" rx="7" className="diagram-focus" />
      <rect x="346" y="75" width="114" height="60" rx="7" className="diagram-box" />
      <text x="76" y="110" textAnchor="middle">Client</text>
      <text x="240" y="100" textAnchor="middle" className="diagram-strong">Auth API</text>
      <text x="240" y="121" textAnchor="middle" className="diagram-small">JWT · 2FA</text>
      <text x="403" y="110" textAnchor="middle">MongoDB</text>
    </>}
    {kind === 'inventory' && <>
      <rect x="42" y="39" width="235" height="152" rx="8" className="diagram-box" />
      <path d="M42 75H277M57 105H260M57 133H260M57 161H260" stroke="#c2b493" fill="none" />
      <text x="59" y="62" className="diagram-strong">Stock records</text>
      {[91, 119, 147].map(y => <g key={y} fill="#b4a27e">
        <rect x="59" y={y} width="9" height="7" rx="2" /><rect x="78" y={y} width="106" height="7" rx="2" /><rect x="228" y={y} width="30" height="7" rx="2" />
      </g>)}
      <path d="M278 115H318" stroke="#9b7944" strokeWidth="1.6" markerEnd="url(#arrow-inventory)" />
      <rect x="320" y="85" width="120" height="60" rx="7" className="diagram-focus" />
      <text x="380" y="111" textAnchor="middle" className="diagram-strong">Stock</text>
      <text x="380" y="130" textAnchor="middle" className="diagram-small">Update</text>
    </>}
  </svg>
}
