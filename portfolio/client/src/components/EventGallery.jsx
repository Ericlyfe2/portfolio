import { motion } from 'framer-motion'

const shots = [
  {
    src: '/gallery-community-event.webp',
    alt: 'Eric Asante with a colleague at a Future Ready community event.',
    title: 'Community & partners',
    subtitle: 'Industry collaborators and supporting organizations at a tech community event.',
  },
  {
    src: '/gallery-devfest-accra.webp',
    alt: 'Eric Asante at DevFest Accra in front of the sponsor backdrop.',
    title: 'DevFest Accra',
    subtitle: 'Google Developer Groups — celebrating Accra’s developer community.',
  },
]

/* Shown beside the section heading. */
const featured = {
  src: '/gallery-robotics-challenge.webp',
  alt: 'Eric Asante and a friend in front of a Robotics for Good Youth Challenge banner.',
  title: 'Robotics for Good Youth Challenge',
  subtitle: 'AI and robotics competition in collaboration with Telecel · 16 May 2026.',
}

const card = {
  hidden: { opacity: 0, y: 48, scale: 0.94 },
  visible: (i) => ({ opacity: 1, y: 0, scale: 1, transition: { delay: i * 0.12, duration: 0.5, ease: [0.16, 1, 0.3, 1] } }),
}

function GalleryCard({ item, index }) {
  return (
    <motion.article custom={index} variants={card} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }}>
      <motion.div
        className="group relative overflow-hidden rounded-card glass border border-cyan/12 p-2 sm:p-3 transition-all duration-200"
        whileHover={{ y: -8, boxShadow: '0 28px 60px -30px rgba(0,0,0,0.85)', borderColor: 'rgba(34,211,238,0.28)' }}
      >
        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan to-purple scale-x-0 group-hover:scale-x-100 origin-left transition-transform ease-out" />

        <div className="relative overflow-hidden rounded-[0.75rem] bg-bg-base/70 aspect-[4/5]">
          <motion.img
            src={item.src}
            alt={item.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center"
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="pointer-events-none absolute inset-0 rounded-[0.75rem]"
            style={{ background: 'linear-gradient(180deg, transparent 55%, rgba(5,7,13,0.9) 100%)' }} />
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 z-10">
            <h3 className="text-step-1 font-semibold text-white drop-shadow-sm mb-1">{item.title}</h3>
            <p className="text-[0.85rem] text-white/80 leading-relaxed max-w-md">{item.subtitle}</p>
          </div>
        </div>
      </motion.div>
    </motion.article>
  )
}

export default function EventGallery() {
  return (
    <section id="gallery" className="relative section-pad bg-bg-3 overflow-hidden">
      <div className="absolute inset-0 grid-bg animate-gridpan pointer-events-none" style={{ maskImage: 'linear-gradient(180deg, #000, transparent 85%)' }} />

      <div className="relative">
        <div className="mb-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="max-w-2xl">
            <p className="eyebrow mb-3">// moments</p>
            <h2 className="text-step-3 md:text-step-4 font-bold mb-4">Out in the <span className="gradient-text">community</span></h2>
            <p className="text-ink-2 leading-relaxed">
              Conferences, meetups, and the sponsors and peers that make Ghana&apos;s tech scene thrive.
            </p>
          </motion.div>

          <div className="w-full max-w-sm shrink-0 mx-auto lg:mx-0">
            <GalleryCard item={featured} index={0} />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {shots.map((item, i) => (
            <GalleryCard key={item.src} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
