import { Cube } from './ThreeD'

/* Fixed positions, so the sparks do not jump around between renders. */
const sparks = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  size: 3 + (i % 4) * 2,
  duration: 4 + (i % 5) * 1.3,
  delay: -((i * 0.83) % 7),
}))

/* The moving scene behind the mobile menu. Pure CSS, so it never disturbs
   the page scroll; styles are in index.css. */
export default function MenuBackdrop() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      <span className="menu-orb menu-orb-a" />
      <span className="menu-orb menu-orb-b" />
      <span className="menu-orb menu-orb-c" />

      <div className="menu-floor"><div className="menu-grid" /></div>

      <span className="menu-ring" />
      <span className="menu-ring" style={{ animationDelay: '-1.6s' }} />
      <span className="menu-ring" style={{ animationDelay: '-3.2s' }} />

      <span className="menu-beam" />

      {sparks.map((s, i) => (
        <span
          key={i}
          className={`menu-spark ${i % 3 ? 'bg-cyan' : 'bg-purple-lt'}`}
          style={{
            left: s.left, width: s.size, height: s.size,
            animationDuration: `${s.duration}s`, animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      <Cube size={92} duration={12} className="right-[10%] top-[14%]" />
      <Cube size={52} duration={8} className="right-[28%] top-[48%]" />
      <Cube size={36} duration={6} className="right-[8%] top-[68%]" />
    </div>
  )
}
