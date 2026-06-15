/**
 * Bespoke SVG artwork — "malha de transmissão".
 * A hand-built energy-grid / power-line motif used in place of stock photography.
 * Animated draw-in lines + pulsing nodes. Pure SVG, no external assets.
 */
export function GridArt({ className = "" }: { className?: string }) {
  // node coordinates for the transmission lattice
  const nodes = [
    [60, 120],
    [200, 70],
    [340, 150],
    [120, 250],
    [280, 240],
    [400, 300],
    [180, 360],
    [330, 400],
    [70, 420],
  ]
  const links: [number, number][] = [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 4],
    [3, 4],
    [2, 5],
    [4, 5],
    [3, 6],
    [4, 7],
    [6, 7],
    [6, 8],
    [5, 7],
  ]

  return (
    <svg
      viewBox="0 0 460 480"
      className={className}
      role="img"
      aria-label="Ilustração de uma malha de transmissão de energia"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="ga-glow" cx="50%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#0f4a26" />
          <stop offset="60%" stopColor="#0a3b1d" />
          <stop offset="100%" stopColor="#06140c" />
        </radialGradient>
        <linearGradient id="ga-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c9f23e" />
          <stop offset="100%" stopColor="#4f7a5e" />
        </linearGradient>
        <filter id="ga-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <rect width="460" height="480" fill="url(#ga-glow)" />

      {/* faint measurement grid */}
      <g stroke="rgba(201,242,62,0.07)" strokeWidth="1">
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 46} y1="0" x2={i * 46} y2="480" />
        ))}
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 48} x2="460" y2={i * 48} />
        ))}
      </g>

      {/* glow under the lattice */}
      <g filter="url(#ga-soft)" opacity="0.5">
        {links.map(([a, b], i) => (
          <line
            key={`g${i}`}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            stroke="#c9f23e"
            strokeWidth="2"
          />
        ))}
      </g>

      {/* transmission links — animated draw-in */}
      <g stroke="url(#ga-line)" strokeWidth="1.5" fill="none">
        {links.map(([a, b], i) => (
          <line
            key={`l${i}`}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            strokeDasharray="600"
            strokeDashoffset="600"
            style={{
              animation: `draw 1.4s cubic-bezier(0.22,1,0.36,1) forwards`,
              animationDelay: `${0.3 + i * 0.09}s`,
            }}
          />
        ))}
      </g>

      {/* substations / nodes */}
      {nodes.map(([x, y], i) => (
        <g key={`n${i}`}>
          <circle
            cx={x}
            cy={y}
            r="9"
            fill="#06140c"
            stroke="#c9f23e"
            strokeWidth="1.5"
          />
          <circle
            cx={x}
            cy={y}
            r="3"
            fill="#c9f23e"
            style={{
              animation: `spark 2.4s ease-in-out infinite`,
              animationDelay: `${i * 0.25}s`,
            }}
          />
        </g>
      ))}

      {/* corner metering readouts */}
      <text x="18" y="34" fill="#c9f23e" opacity="0.8" fontSize="11" fontFamily="monospace">
        kWh · LIVRE
      </text>
      <text x="338" y="462" fill="#9bb29f" opacity="0.7" fontSize="11" fontFamily="monospace">
        I-REC ✓
      </text>
    </svg>
  )
}
