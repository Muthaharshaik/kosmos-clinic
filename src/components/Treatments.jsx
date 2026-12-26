import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { treatments } from '../data/clinic'
import { Icon } from './Icon'

const tabs = [
  { key: 'skin', label: 'Skin Care' },
  { key: 'hair', label: 'Hair Care' },
  { key: 'aesthetic', label: 'Aesthetic' },
]

export const Treatments = () => {
  const [active, setActive] = useState('skin')

  return (
    <section id="treatments" className="section treatments">
      <div className="container">
        <div className="section__head reveal">
          <span className="eyebrow eyebrow--light">Our Treatments</span>
          <h2>Advanced care for every <em>skin & hair</em> concern</h2>
          <p>From stubborn acne to thinning hair, Dr. Naveena uses proven, modern techniques tailored to you.</p>
        </div>

        <div className="tabs reveal" role="tablist">
          {tabs.map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={active === t.key}
              className={`tabs__btn ${active === t.key ? 'tabs__btn--active' : ''}`}
              onClick={() => setActive(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="treatments__grid" key={active}>
          {treatments[active].map((t, i) => (
            <article key={t.title} className="treatment" style={{ '--i': i }}>
              <div className="treatment__icon"><Icon name={t.icon} size={26} /></div>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
              <a href="#appointment" className="treatment__link">
                Book now <ArrowRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
