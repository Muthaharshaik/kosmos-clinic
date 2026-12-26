import { CircleCheck } from 'lucide-react'
import { clinic, reasons } from '../data/clinic'
import { Icon } from './Icon'

const points = [
  'Root-cause diagnosis, not quick fixes',
  'Transparent pricing — no hidden costs',
  'Hygienic, calm and private clinic space',
  'Follow-up care included in every plan',
]

export const About = () => (
  <section id="about" className="section about">
    <div className="container about__grid">
      <div className="about__visual reveal">
        <div className="about__card about__card--main">
          <span className="about__years">5+</span>
          <span>Years of trusted<br />skin & hair care</span>
        </div>
        <div className="about__card about__card--accent">
          <Icon name="Leaf" size={30} />
          <p>"Healthy skin is a reflection of overall wellness."</p>
        </div>
      </div>

      <div className="about__content reveal" style={{ '--delay': '0.1s' }}>
        <span className="eyebrow">About {clinic.name}</span>
        <h2>Where medical expertise meets <em>gentle, personal</em> care</h2>
        <p>
          {clinic.fullName} is a board-certified, dermatologist-led clinic in {clinic.city} dedicated
          to helping you feel confident in your own skin. Equipped with state-of-the-art technology
          including Celluma LED therapy, we combine clinical precision with a warm, unhurried
          approach — taking the time to understand your concerns before recommending any treatment.
        </p>
        <ul className="checklist">
          {points.map((p) => (
            <li key={p}><CircleCheck size={20} /> {p}</li>
          ))}
        </ul>
        <a href="#appointment" className="btn btn--primary">Book a Consultation</a>
      </div>
    </div>

    <div className="container reasons">
      {reasons.map((r, i) => (
        <article key={r.title} className="reason reveal" style={{ '--delay': `${i * 0.08}s` }}>
          <div className="reason__icon"><Icon name={r.icon} /></div>
          <h3>{r.title}</h3>
          <p>{r.desc}</p>
        </article>
      ))}
    </div>
  </section>
)
