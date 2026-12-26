import { ArrowRight, Star, ShieldCheck, Sparkles, CalendarCheck } from 'lucide-react'
import { clinic, stats } from '../data/clinic'

export const Hero = () => (
  <section id="home" className="hero">
    <div className="hero__blob hero__blob--1" />
    <div className="hero__blob hero__blob--2" />

    <div className="container hero__grid">
      <div className="hero__content reveal">
        <span className="eyebrow">
          <Sparkles size={14} /> Board-Certified Dermatologist
        </span>
        <h1>
          Your skin deserves <em>expert</em> care
        </h1>
        <p className="hero__lead">
          Advanced, science-backed treatments for acne, pigmentation, hair fall and
          aesthetic care — personalised by {clinic.name} in {clinic.city}.
        </p>

        <div className="hero__ctas">
          <a href="#appointment" className="btn btn--primary btn--lg">
            Book Free Consultation <ArrowRight size={18} />
          </a>
          <a href="#treatments" className="btn btn--ghost btn--lg">
            Explore Treatments
          </a>
        </div>

        <div className="hero__trust">
          <div className="avatars" aria-hidden="true">
            {['PS', 'RM', 'DK', 'AP'].map((i) => <span key={i}>{i}</span>)}
          </div>
          <div>
            <div className="stars">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              <strong>{clinic.rating}</strong>
            </div>
            <small>Rated by {clinic.reviewCount}+ patients on Google</small>
          </div>
        </div>
      </div>

      <div className="hero__visual reveal" style={{ '--delay': '0.15s' }}>
        <div className="hero__arch">
          {/* Woman silhouette SVG in pink */}
          <svg viewBox="0 0 200 260" className="hero__silhouette" aria-hidden="true">
            <defs>
              <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#e91e8c" />
                <stop offset="1" stopColor="#d6006c" />
              </linearGradient>
              <linearGradient id="lg2" x1="0" y1="0" x2="0.5" y2="1">
                <stop offset="0" stopColor="#ff87b2" />
                <stop offset="1" stopColor="#d6006c" />
              </linearGradient>
            </defs>
            {/* Circle frame */}
            <circle cx="100" cy="130" r="85" fill="none" stroke="url(#lg)" strokeWidth="3" opacity="0.6" />
            {/* Hair flowing */}
            <path d="M120 55c-12 10-22 28-20 52 1 14 6 26 14 35-4-20-2-42 8-60 6-10 8-18 -2-27z" fill="url(#lg)" />
            <path d="M130 130c-14 2-24 14-26 32 14 0 26-12 26-32z" fill="url(#lg2)" />
            {/* Face silhouette */}
            <path d="M95 80c-16 20-20 48-14 76" stroke="#ff87b2" strokeWidth="1.5" fill="none" opacity=".4" />
            {/* Sparkle */}
            <path d="M145 60l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#ff87b2" />
            <path d="M70 180l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="#d6006c" opacity=".5" />
          </svg>
        </div>

        <div className="float-card float-card--top">
          <ShieldCheck size={22} />
          <div>
            <strong>State-of-the-Art</strong>
            <small>Celluma LED & Lasers</small>
          </div>
        </div>
        <div className="float-card float-card--bottom">
          <CalendarCheck size={22} />
          <div>
            <strong>Easy Booking</strong>
            <small>Call, WhatsApp or online</small>
          </div>
        </div>
        <div className="float-badge">
          <strong>{clinic.rating}</strong>
          <Star size={14} fill="currentColor" />
          <small>Google</small>
        </div>
      </div>
    </div>

    <div className="container">
      <div className="stats reveal">
        {stats.map((s) => (
          <div key={s.label} className="stats__item">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
)
