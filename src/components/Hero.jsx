import { ArrowRight, Star, ShieldCheck, Sparkles, CalendarCheck } from 'lucide-react'
import { clinic, stats } from '../data/clinic'

export const Hero = () => (
  <section id="home" className="hero">
    <div className="hero__blob hero__blob--1" />
    <div className="hero__blob hero__blob--2" />

    <div className="container hero__grid">
      <div className="hero__content reveal">
        <span className="eyebrow">
          <Sparkles size={14} /> Dermatologist-led Skin & Hair Care
        </span>
        <h1>
          Reveal the <em>healthiest</em> version of your skin & hair
        </h1>
        <p className="hero__lead">
          Advanced, science-backed treatments for acne, pigmentation, hair fall and
          anti-ageing — personalised by expert dermatologists at {clinic.name}.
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
          <svg viewBox="0 0 200 260" className="hero__silhouette" aria-hidden="true">
            <defs>
              <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#2c6a55" />
                <stop offset="1" stopColor="#183D32" />
              </linearGradient>
            </defs>
            <path d="M110 18c-40 30-62 72-55 120 5 36 26 62 52 82-14-46-6-96 22-140 16-26 18-44-19-62z" fill="url(#lg)" />
            <path d="M84 60c-22 26-30 58-24 92" stroke="#e9dcc4" strokeWidth="2" fill="none" opacity=".5" />
            <path d="M150 150c-30 4-50 28-52 62 30-2 52-26 52-62z" fill="#C9A86A" />
            <path d="M160 40l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#C9A86A" />
          </svg>
        </div>

        <div className="float-card float-card--top">
          <ShieldCheck size={22} />
          <div>
            <strong>US-FDA Approved</strong>
            <small>Lasers & technology</small>
          </div>
        </div>
        <div className="float-card float-card--bottom">
          <CalendarCheck size={22} />
          <div>
            <strong>Same-day Slots</strong>
            <small>Book in under a minute</small>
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
