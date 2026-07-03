import { motion } from 'framer-motion'
import { ChapterOpener } from '../layout/ChapterOpener'
import { BreatherBand } from '../layout/BreatherBand'
import { SDLCMirror } from '../layout/SDLCMirror'
import { DefinitionTable } from '../content/DefinitionTable'
import { AnalogyCallout } from '../callouts/Callout'
import { ConceptCard } from '../cards/ConceptCard'
import { FramedImage } from '../media/FramedImage'
import { useInView } from '../../hooks/useInView'
import { section01 } from '../../content/section01'
import { lensAnalogies } from '../../content/lenses'

function SectionBlock({ children, light }: { children: React.ReactNode; light?: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.1 })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`px-8 lg:px-24 py-16 ${light ? 'ground-light' : ''}`}
    >
      <div className="max-w-3xl mx-auto">{children}</div>
    </motion.div>
  )
}

function Heading2({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2 className={`font-display font-bold text-2xl lg:text-3xl mb-6 ${light ? 'text-stone-900' : 'text-white'}`}
        style={{ letterSpacing: '-0.02em' }}>
      {children}
    </h2>
  )
}

function Body({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`text-base lg:text-lg leading-reading mb-6 last:mb-0 ${light ? 'text-stone-700' : 'text-white/65'}`}>
      {children}
    </p>
  )
}

export function Section01World() {
  const s = section01
  const clinicalTrialAnalogy = lensAnalogies.find(a => a.concept === 'clinical-trial')!
  const statProgAnalogy = lensAnalogies.find(a => a.concept === 'stat-programmer-role')!

  return (
    <section id="section-01">
      <div className="bg-lab">
        <ChapterOpener
          num={s.chapterNum}
          stage={s.stage}
          title={s.title}
          promise={s.promise}
        />
        <SDLCMirror />
      </div>

      {/* Opening — dark */}
      <SectionBlock>
        <Heading2>{s.whatIsATrial.heading}</Heading2>
        <Body>{s.opening.para1}</Body>
        <Body>{s.whatIsATrial.body}</Body>
        <AnalogyCallout analogies={clinicalTrialAnalogy} />
      </SectionBlock>

      {/* Trial phases pipeline — dark */}
      <div className="px-8 lg:px-24 py-4 bg-lab">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-6">Trial Pipeline</p>
          <div className="flex items-center gap-0 overflow-x-auto">
            {['Pre-clinical', 'Phase I', 'Phase II', 'Phase III', 'Submission', 'Phase IV'].map((phase, i) => (
              <motion.div
                key={phase}
                className="flex items-center flex-shrink-0"
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <div className="flex flex-col items-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-signal/60 mb-2" />
                  <span className="text-xs font-mono text-white/40 text-center whitespace-nowrap px-2">{phase}</span>
                </div>
                {i < 5 && <div className="w-8 lg:w-16 h-px bg-signal/20 mb-5 flex-shrink-0" />}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Where stat prog fits — light */}
      <div className="ground-light">
        <SectionBlock light>
          <Heading2 light>{s.whereStatProgFits.heading}</Heading2>
          <Body light>{s.whereStatProgFits.body}</Body>
          <FramedImage src="/images/image3.png" alt="Statistical programmer day-to-day work" caption="Your day-to-day work as a statistical programmer" stageLabel="Stage 01 · Role" className="my-6" />
          <AnalogyCallout analogies={statProgAnalogy} light />
          <ul className="mt-6 space-y-2">
            {s.whereStatProgFits.dailyWork.map((item, i) => (
              <li key={i} className="flex gap-3 text-sm text-stone-700">
                <span className="text-signal mt-0.5 flex-shrink-0">▸</span>
                {item}
              </li>
            ))}
          </ul>
        </SectionBlock>
      </div>

      {/* Stakeholders — dark */}
      <SectionBlock>
        <Heading2>{s.stakeholders.heading}</Heading2>
        <Body>{s.stakeholders.body}</Body>
        <Body>{s.stakeholders.team}</Body>
        <Body>{s.stakeholders.standards}</Body>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {s.stakeholders.stakeholderList.map((sh, i) => (
            <ConceptCard
              key={sh.role}
              title={sh.role}
              description={sh.description}
              accent="#22d3c8"
              delay={i * 0.07}
            />
          ))}
        </div>
      </SectionBlock>

      {/* Breather */}
      <BreatherBand quote="Everything you program traces back to this document." />

      {/* Protocol — light */}
      <div className="ground-light">
        <SectionBlock light>
          <Heading2 light>{s.protocol.heading}</Heading2>
          <Body light>{s.protocol.intro}</Body>
          <Body light>{s.protocol.body}</Body>
          <div className="mt-6 rounded-2xl overflow-hidden border border-stone-200">
            <DefinitionTable
              light
              columns={[
                { key: 'component', label: 'Component' },
                { key: 'defines', label: 'What It Defines' },
                { key: 'whyYouCare', label: 'Why You Care' },
              ]}
              rows={s.protocol.table}
            />
          </div>
          <p className="mt-4 text-sm text-stone-500 italic">{s.protocol.footer}</p>
        </SectionBlock>
      </div>

      {/* CRF, CDASH, EDC — dark */}
      <SectionBlock>
        <Heading2>{s.crf.heading}</Heading2>
        <Body>{s.crf.body}</Body>
        <FramedImage src="/images/image4.png" alt="Case Report Form capturing patient data" caption="The CRF — every measurement, symptom, and lab result flows through this structured document" stageLabel="Stage 01 · CRF" className="mt-6" />
      </SectionBlock>

      <div className="ground-light">
        <SectionBlock light>
          <Heading2 light>{s.cdash.heading}</Heading2>
          <Body light>{s.cdash.problem}</Body>
          <Body light>{s.cdash.solution}</Body>
          <div className="mt-6 rounded-2xl overflow-hidden border border-stone-200">
            <DefinitionTable
              light
              columns={[
                { key: 'element', label: 'Element' },
                { key: 'standardizes', label: 'What It Standardizes' },
                { key: 'example', label: 'Example' },
              ]}
              rows={s.cdash.table}
            />
          </div>
          <p className="mt-4 text-sm text-stone-500 italic">{s.cdash.footer}</p>
        </SectionBlock>
      </div>

      <SectionBlock>
        <Heading2>{s.edc.heading}</Heading2>
        <Body>{s.edc.body}</Body>
        <FramedImage src="/images/image5.png" alt="Electronic Data Capture system interface" caption="EDC — real-time data entry with built-in validation. Blood pressure can't be negative? The system won't allow it." stageLabel="Stage 01 · EDC" className="mt-6 mb-8" />
        <div className="mt-8">
          <Heading2>{s.cdms.heading}</Heading2>
          <Body>{s.cdms.body}</Body>
        </div>
      </SectionBlock>

      {/* Mrs Johnson micro-story — dramatic */}
      <div className="bg-lab-mid py-20 px-8 lg:px-24">
        <div className="max-w-3xl mx-auto">
          <p className="font-mono text-xs text-signal/60 uppercase tracking-widest mb-8">
            {s.mrsJohnson.heading}
          </p>
          <p className="text-lg text-white/50 mb-4 italic">{s.mrsJohnson.intro}</p>

          {/* The data point trace */}
          <div className="space-y-6">
            {[
              { label: 'Site visit', text: s.mrsJohnson.story, icon: '◉', color: '#22d3c8' },
              { label: 'Data query', text: s.mrsJohnson.query, icon: '⚠', color: '#f59e0b' },
              { label: 'Database lock', text: s.mrsJohnson.lock, icon: '▲', color: '#10b981' },
            ].map((step, i) => (
              <motion.div
                key={step.label}
                className="flex gap-5"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              >
                <div className="flex flex-col items-center flex-shrink-0">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm"
                    style={{ backgroundColor: `${step.color}20`, color: step.color, border: `1px solid ${step.color}40` }}
                  >
                    {step.icon}
                  </div>
                  {i < 2 && <div className="w-px flex-1 mt-2 bg-white/10 min-h-[2rem]" />}
                </div>
                <div className="pb-6">
                  <p className="font-mono text-xs uppercase tracking-wider mb-2" style={{ color: step.color }}>
                    {step.label}
                  </p>
                  <p className="text-white/60 text-base leading-relaxed">{step.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* The data value itself */}
          <motion.div
            className="mt-8 p-6 rounded-2xl bg-signal/5 border border-signal/20 text-center"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-xs text-signal/50 uppercase tracking-widest mb-3">Mrs. Johnson · Week 4 · Systolic BP</p>
            <p className="font-mono text-5xl font-bold text-signal" style={{ textShadow: '0 0 30px rgba(34,211,200,0.4)' }}>
              128<span className="text-2xl text-signal/50">/82</span>
            </p>
            <p className="font-mono text-xs text-white/30 mt-2">mmHg — now entering the pipeline</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
