// A simple drawing of downtown Sunbury: the village square and the four streets
// around it. Not to scale, just enough to find the door.
export default function SquareMap({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 560"
      className={className}
      role="img"
      aria-label="Map: Branch Pizza is on the east side of South Vernon Street, facing the village square, between East Cherry Street and East Granville Street."
    >
      <g stroke="#fff" strokeLinecap="round">
        <path d="M-20 92H660M-20 452H660" strokeWidth="44" />
        <path d="M112-20V580M432-20V580" strokeWidth="44" />
      </g>
      <rect x="150" y="130" width="244" height="284" rx="26" fill="#5f7f1d" />
      <path d="M150 130L394 414M394 130L150 414" stroke="#a9c93f" strokeWidth="9" />
      <circle cx="272" cy="272" r="60" fill="#a9c93f" />
      <g fill="#48640f">
        <circle cx="196" cy="236" r="20" />
        <circle cx="192" cy="322" r="24" />
        <circle cx="352" cy="226" r="22" />
        <circle cx="350" cy="326" r="19" />
        <circle cx="272" cy="172" r="19" />
        <circle cx="272" cy="380" r="21" />
      </g>
      <g fill="#15100e" fontFamily="var(--body)" fontWeight="600" fontSize="22">
        <text x="150" y="100">
          Cherry St
        </text>
        <text x="150" y="460">
          Granville St
        </text>
        <text transform="translate(120 330) rotate(-90)">Columbus St</text>
        <text transform="translate(440 402) rotate(-90)">Vernon St</text>
        <text x="272" y="280" textAnchor="middle" fontWeight="700">
          The square
        </text>
      </g>
      <g>
        <rect x="476" y="196" width="66" height="78" rx="10" fill="#15100e" />
        <path
          d="M476 226q8.250 14 16.500 0q8.250 14 16.500 0q8.250 14 16.500 0q8.250 14 16.500 0V206a10 10 0 0 0-10-10H486a10 10 0 0 0-10 10Z"
          fill="#cf1f1c"
        />
        <circle cx="509" cy="150" r="33" fill="#cf1f1c" />
        <path d="M485 172L509 206L533 172Z" fill="#cf1f1c" />
        <circle cx="509" cy="150" r="13" fill="#fff" />
        <text x="478" y="312" fontFamily="var(--display)" fontWeight="700" fontSize="27" fill="#15100e">
          Branch
        </text>
        <text x="478" y="342" fontFamily="var(--display)" fontWeight="700" fontSize="27" fill="#15100e">
          Pizza
        </text>
      </g>
    </svg>
  )
}
