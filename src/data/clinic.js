// ─────────────────────────────────────────────────────────────
//  All business details live here. Replace the values marked
//  "PLACEHOLDER" with the real info from the Google listing.
// ─────────────────────────────────────────────────────────────

export const clinic = {
  name: 'Kosmos',
  tagline: 'Skin & Hair Clinic',
  phone: '+91 63005 30676', // PLACEHOLDER
  whatsapp: '9163005 30676', // PLACEHOLDER – digits only, with country code
  address: 'Pillar No 1134, Street No. 1, RTC Cross Road, Chikkadpally, Himayatnagar, Hyderabad, Telangana 500020', // PLACEHOLDER
  mapQuery: 'Kosmos Skin & Hair Clinic', // used for the Google Maps embed
  hours: [
    { days: 'Mon – Sat', time: '10:00 AM – 8:00 PM' }, // PLACEHOLDER
    { days: 'Sunday', time: '10:00 AM – 2:00 PM' }, // PLACEHOLDER
  ],
  rating: 4.8, // PLACEHOLDER – Google rating
  reviewCount: 500, // PLACEHOLDER – number of Google reviews
}

export const stats = [
  { value: `${clinic.rating}★`, label: 'Google Rating' },
  { value: `${clinic.reviewCount}+`, label: 'Happy Reviews' },
  { value: '10K+', label: 'Treatments Done' },
  { value: '8+', label: 'Years of Care' },
]

export const treatments = {
  skin: [
    { icon: 'Sparkles', title: 'Acne & Scar Treatment', desc: 'Clear active breakouts and smooth stubborn scars with medical peels, lasers and microneedling.' },
    { icon: 'Sun', title: 'Pigmentation & Melasma', desc: 'Even out dark spots, tanning and melasma with targeted, dermatologist-led protocols.' },
    { icon: 'Droplets', title: 'HydraFacial & Glow', desc: 'Deep cleanse, exfoliate and hydrate for instantly radiant, healthy-looking skin.' },
    { icon: 'Gem', title: 'Anti-Ageing', desc: 'Botox, fillers and skin boosters that soften fine lines while keeping you looking like you.' },
    { icon: 'Zap', title: 'Laser Hair Reduction', desc: 'US-FDA approved lasers for long-lasting, comfortable hair reduction on all skin types.' },
    { icon: 'Microscope', title: 'Clinical Dermatology', desc: 'Expert diagnosis and care for eczema, psoriasis, allergies, infections and more.' },
  ],
  hair: [
    { icon: 'Syringe', title: 'PRP / GFC Therapy', desc: 'Your own growth factors, concentrated to strengthen roots and revive thinning hair.' },
    { icon: 'Leaf', title: 'Hair Fall Control', desc: 'Scalp analysis, nutrition and medical therapy to stop hair fall at its root cause.' },
    { icon: 'Scan', title: 'Hair Transplant', desc: 'Natural-looking FUE transplants planned around your hairline and face shape.' },
    { icon: 'Wand', title: 'Dandruff & Scalp Care', desc: 'Treat flaking, itching and scalp infections for a calm, healthy scalp.' },
    { icon: 'Flower2', title: 'Alopecia Treatment', desc: 'Specialised care for patchy hair loss and pattern baldness in men and women.' },
    { icon: 'Stethoscope', title: 'Trichology Consult', desc: 'In-depth hair & scalp evaluation with a personalised, evidence-based plan.' },
  ],
}

export const reasons = [
  { icon: 'BadgeCheck', title: 'Certified Dermatologists', desc: 'Every treatment is planned and supervised by qualified skin & hair specialists.' },
  { icon: 'ShieldCheck', title: 'Safe, Approved Technology', desc: 'US-FDA approved lasers and medical-grade products — never shortcuts.' },
  { icon: 'HandHeart', title: 'Personalised Plans', desc: 'No one-size-fits-all packages. Your plan is built around your skin and goals.' },
  { icon: 'Award', title: 'Proven Results', desc: `Trusted by ${clinic.reviewCount}+ reviewers with a ${clinic.rating}★ rating on Google.` },
]

export const steps = [
  { title: 'Consultation', desc: 'Meet our dermatologist and share your concerns and history.' },
  { title: 'Skin / Scalp Analysis', desc: 'A detailed assessment to find the real root cause.' },
  { title: 'Custom Plan', desc: 'A clear treatment plan with sessions, timelines and costs.' },
  { title: 'Visible Results', desc: 'Regular follow-ups so your results last.' },
]

export const doctors = [
  { name: 'Dr. Ananya Rao', role: 'Chief Dermatologist', qual: 'MBBS, MD (Dermatology)', exp: '10+ yrs experience', initials: 'AR' }, // PLACEHOLDER
  { name: 'Dr. Karthik Reddy', role: 'Hair Restoration Specialist', qual: 'MBBS, DDVL, FHRS', exp: '8+ yrs experience', initials: 'KR' }, // PLACEHOLDER
  { name: 'Dr. Sneha Varma', role: 'Cosmetic Dermatologist', qual: 'MBBS, DVD, Fellowship in Aesthetics', exp: '6+ yrs experience', initials: 'SV' }, // PLACEHOLDER
]

// PLACEHOLDER – paste a few real Google reviews here (with permission)
export const testimonials = [
  { name: 'Priya S.', treatment: 'Acne Scar Treatment', text: 'After years of trying everything, my acne scars have visibly reduced in just a few sessions. The doctor explained every step and never pushed unnecessary treatments.' },
  { name: 'Rahul M.', treatment: 'PRP Hair Therapy', text: 'My hair fall was serious and I was losing confidence. Six months in, the difference is clear. Very professional and hygienic clinic.' },
  { name: 'Divya K.', treatment: 'Pigmentation', text: 'Friendly staff, on-time appointments and real results. My melasma is so much lighter now. Highly recommend Kosmos!' },
  { name: 'Arjun P.', treatment: 'Laser Hair Reduction', text: 'Comfortable sessions and transparent pricing. The team made me feel at ease from the first visit.' },
]

export const faqs = [
  { q: 'Do I need an appointment for a consultation?', a: 'Walk-ins are welcome, but booking ahead guarantees your slot and minimises waiting time. You can book via call, WhatsApp or the form on this page.' },
  { q: 'Are the treatments safe for Indian skin types?', a: 'Yes. Our dermatologists select lasers, peels and settings specifically suited to Indian skin to minimise side effects such as pigmentation.' },
  { q: 'How many sessions will I need?', a: 'It depends on your concern and skin. After your consultation, the doctor will give you a clear plan with the expected number of sessions and timeline.' },
  { q: 'Is PRP hair treatment painful?', a: 'Most patients feel only mild discomfort. We use numbing cream to keep the procedure comfortable, and you can resume normal activities the same day.' },
  { q: 'Do you offer treatments for men?', a: 'Absolutely. We treat men and women for hair loss, acne, pigmentation, laser hair reduction, anti-ageing and more.' },
]
