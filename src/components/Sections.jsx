import { useEffect, useState } from 'react'
import {
  Star, Quote, ChevronDown, Phone, MapPin, Clock, Mail, MessageCircle, ArrowRight, CalendarCheck,
} from 'lucide-react'
import { clinic, steps, doctors, testimonials, faqs, treatments } from '../data/clinic'
import { Logo } from './Header'

const today = new Date().toISOString().split('T')[0]
const year = new Date().getFullYear()
const tel = `tel:${clinic.phone.replace(/\s/g, '')}`

/* ───────── Process ───────── */
export const Process = () => (
  <section className="section process">
    <div className="container">
      <div className="section__head reveal">
        <span className="eyebrow">Your Journey</span>
        <h2>Four simple steps to <em>visible results</em></h2>
      </div>
      <ol className="process__list">
        {steps.map((s, i) => (
          <li key={s.title} className="process__step reveal" style={{ '--delay': `${i * 0.1}s` }}>
            <span className="process__num">0{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
)

/* ───────── Doctors ───────── */
export const Doctors = () => (
  <section id="doctors" className="section doctors">
    <div className="container">
      <div className="section__head reveal">
        <span className="eyebrow">Your Dermatologist</span>
        <h2>Meet <em>Dr. Naveena</em></h2>
        <p>Board-certified dermatologist specialising in skin, hair and aesthetic care.</p>
      </div>
      <div className="doctors__grid">
        {doctors.map((d, i) => (
          <article key={d.name} className="doctor reveal" style={{ '--delay': `${i * 0.1}s` }}>
            <div className="doctor__photo">
              <span>{d.initials}</span>
            </div>
            <div className="doctor__body">
              <h3>{d.name}</h3>
              <span className="doctor__role">{d.role}</span>
              <p>{d.qual}</p>
              <small>{d.exp}</small>
              {clinic.instagram && (
                <a className="insta-link" href={clinic.instagram} target="_blank" rel="noreferrer" style={{ marginTop: 14, display: 'inline-flex' }}>
                  Follow on Instagram →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

/* ───────── Testimonials ───────── */
export const Testimonials = () => {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 5500)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="reviews" className="section reviews">
      <div className="container reviews__grid">
        <div className="reviews__intro reveal">
          <span className="eyebrow eyebrow--light">Patient Stories</span>
          <h2>Loved by <em>{clinic.reviewCount}+</em> patients</h2>
          <div className="reviews__score">
            <strong>{clinic.rating}</strong>
            <div>
              <div className="stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <small>Average Google rating</small>
            </div>
          </div>
          <a
            className="btn btn--gold"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.mapQuery)}`}
            target="_blank"
            rel="noreferrer"
          >
            Read reviews on Google <ArrowRight size={16} />
          </a>
        </div>

        <div className="reviews__slider reveal" style={{ '--delay': '0.1s' }}>
          {testimonials.map((t, i) => (
            <figure key={t.name} className={`review ${i === idx ? 'review--active' : ''}`} aria-hidden={i !== idx}>
              <Quote size={40} className="review__quote" />
              <div className="stars">
                {[...Array(5)].map((_, k) => <Star key={k} size={16} fill="currentColor" />)}
              </div>
              <blockquote>{t.text}</blockquote>
              <figcaption>
                <span className="review__avatar">{t.name[0]}</span>
                <div>
                  <strong>{t.name}</strong>
                  <small>{t.treatment}</small>
                </div>
              </figcaption>
            </figure>
          ))}
          <div className="dots">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                className={i === idx ? 'dot dot--active' : 'dot'}
                aria-label={`Show review ${i + 1}`}
                onClick={() => setIdx(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────── FAQ ───────── */
export const Faq = () => {
  const [open, setOpen] = useState(0)
  return (
    <section className="section faq">
      <div className="container faq__grid">
        <div className="section__head section__head--left reveal">
          <span className="eyebrow">FAQ</span>
          <h2>Questions? <em>We've got answers.</em></h2>
          <p>Can't find what you're looking for? Call us at <a href={tel}>{clinic.phone}</a>.</p>
        </div>
        <div className="faq__list reveal" style={{ '--delay': '0.1s' }}>
          {faqs.map((f, i) => (
            <div key={f.q} className={`faq__item ${open === i ? 'faq__item--open' : ''}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                {f.q}
                <ChevronDown size={20} />
              </button>
              <div className="faq__answer">
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── Appointment ───────── */
export const Appointment = () => {
  const [form, setForm] = useState({ name: '', phone: '', concern: '', date: '' })
  const [sent, setSent] = useState(false)
  const allTreatments = [...treatments.skin, ...treatments.hair, ...(treatments.aesthetic || [])].map((t) => t.title)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const msg = [
      `Hi ${clinic.name}! I'd like to book an appointment.`,
      '',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Concern: ${form.concern || 'General consultation'}`,
      `Preferred date: ${form.date || 'Any'}`,
    ].join('\n')
    window.open(`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank')
    setSent(true)
  }

  return (
    <section id="appointment" className="section appointment">
      <div className="container appointment__box reveal">
        <div className="appointment__info">
          <span className="eyebrow eyebrow--light">Book an Appointment</span>
          <h2>Start your journey to <em>glowing skin</em> today</h2>
          <p>Fill in your details and we'll confirm your slot on WhatsApp within minutes.</p>
          <div className="appointment__contacts">
            <a href={tel}><Phone size={18} /> {clinic.phone}</a>
            <a href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>

        <form className="appointment__form" onSubmit={submit}>
          {sent ? (
            <div className="appointment__done">
              <CalendarCheck size={44} />
              <h3>Thank you, {form.name.split(' ')[0]}!</h3>
              <p>Your request is ready to send on WhatsApp. Our team will confirm your slot shortly.</p>
              <button type="button" className="btn btn--ghost" onClick={() => setSent(false)}>Book another</button>
            </div>
          ) : (
            <>
              <label>
                Full name
                <input name="name" required value={form.name} onChange={update} placeholder="Your name" />
              </label>
              <label>
                Phone number
                <input name="phone" type="tel" required pattern="[0-9+\s\-]{10,15}" value={form.phone} onChange={update} placeholder="10-digit mobile number" />
              </label>
              <label>
                Concern
                <select name="concern" value={form.concern} onChange={update}>
                  <option value="">General consultation</option>
                  {allTreatments.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
              <label>
                Preferred date
                <input name="date" type="date" value={form.date} onChange={update} min={today} />
              </label>
              <button className="btn btn--primary btn--lg btn--block" type="submit">
                Request Appointment <ArrowRight size={18} />
              </button>
              <small className="appointment__note">100% confidential · No spam, ever</small>
            </>
          )}
        </form>
      </div>
    </section>
  )
}

/* ───────── Contact ───────── */
export const Contact = () => (
  <section id="contact" className="section contact">
    <div className="container contact__grid">
      <div className="contact__info reveal">
        <span className="eyebrow">Visit Us</span>
        <h2>We'd love to <em>see you</em></h2>
        <ul className="contact__list">
          <li><MapPin size={20} /><div><strong>Address</strong><span>{clinic.address}</span></div></li>
          <li><Phone size={20} /><div><strong>Phone</strong><a href={tel}>{clinic.phone}</a></div></li>
          {clinic.email && (
            <li><Mail size={20} /><div><strong>Email</strong><a href={`mailto:${clinic.email}`}>{clinic.email}</a></div></li>
          )}
          <li>
            <Clock size={20} />
            <div>
              <strong>Clinic Hours</strong>
              {clinic.hours.map((h) => <span key={h.days}>{h.days}: {h.time}</span>)}
            </div>
          </li>
        </ul>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <a
            className="btn btn--primary"
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(clinic.mapQuery)}`}
            target="_blank"
            rel="noreferrer"
          >
            Get Directions <ArrowRight size={16} />
          </a>
          {clinic.instagram && (
            <a className="btn btn--ghost" href={clinic.instagram} target="_blank" rel="noreferrer">
              Follow on Instagram
            </a>
          )}
        </div>
      </div>
      <div className="contact__map reveal" style={{ '--delay': '0.1s' }}>
        <iframe
          title="Clinic location"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(clinic.mapQuery)}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  </section>
)

/* ───────── Footer ───────── */
export const Footer = () => (
  <footer className="footer">
    <div className="container footer__grid">
      <div className="footer__brand">
        <Logo light />
        <p>Board-certified dermatologist offering advanced skin, hair & aesthetic care. Look good, feel confident.</p>
      </div>
      <div>
        <h4>Skin</h4>
        {treatments.skin.slice(0, 4).map((t) => <a key={t.title} href="#treatments">{t.title}</a>)}
      </div>
      <div>
        <h4>Hair</h4>
        {treatments.hair.slice(0, 4).map((t) => <a key={t.title} href="#treatments">{t.title}</a>)}
      </div>
      <div>
        <h4>Contact</h4>
        <a href={tel}>{clinic.phone}</a>
        {clinic.email && <a href={`mailto:${clinic.email}`}>{clinic.email}</a>}
        {clinic.instagram && <a href={clinic.instagram} target="_blank" rel="noreferrer">Instagram</a>}
        <span>{clinic.hours[0].days}: {clinic.hours[0].time}</span>
      </div>
    </div>
    <div className="container footer__bottom">
      <span>© {year} {clinic.name} {clinic.tagline}. All rights reserved.</span>
      <span>Designed with 💗 by Tflyind.com</span>
    </div>
  </footer>
)

/* ───────── Floating WhatsApp ───────── */
export const WhatsAppFab = () => (
  <a className="wa-fab" href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
    <MessageCircle size={26} />
  </a>
)
