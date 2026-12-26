// ─────────────────────────────────────────────────────────────
//  Dr. Naveena's Skin & Hair Clinic — business details
//  Replace any value still marked PLACEHOLDER with real info.
// ─────────────────────────────────────────────────────────────

export const clinic = {
  name: "Dr. Naveena's",
  tagline: 'Skin & Hair Clinic',
  fullName: "Dr. Naveena's Skin Clinic",
  phone: '+91 7675869548',
  whatsapp: '917675869548', // digits only, with country code
  email: 'info@drnaveenaskinclinic.in', // PLACEHOLDER
  instagram: 'https://www.instagram.com/drnaveenasskinclinic/',
  address: 'Ground floor, Presido towers, B272, near Mini Bypass Road, Srihari Nagar, Ramalinga Puram, Nellore, Andhra Pradesh 524003',
  city: 'Hyderabad',
  mapQuery: "Dr. Naveena's Skin clinic",
  hours: [
    { days: 'Mon – Sat', time: '10:00 AM – 8:00 PM' }, // PLACEHOLDER
    { days: 'Sunday', time: 'Closed' }, // PLACEHOLDER
  ],
  rating: 4.8, // PLACEHOLDER – Google rating
  reviewCount: 200, // PLACEHOLDER – number of Google reviews
}

export const stats = [
  { value: `${clinic.rating}★`, label: 'Google Rating' },
  { value: `${clinic.reviewCount}+`, label: 'Happy Reviews' },
  { value: '5K+', label: 'Treatments Done' },
  { value: '5+', label: 'Years of Care' },
]

export const treatments = {
  skin: [
    { icon: 'Sparkles', title: 'Acne & Scar Treatment', desc: 'Clear active breakouts and smooth stubborn scars with medical peels, lasers and microneedling.' },
    { icon: 'Sun', title: 'Pigmentation & Melasma', desc: 'Even out dark spots, tanning and melasma with targeted, dermatologist-led protocols.' },
    { icon: 'Droplets', title: 'HydraFacial & Glow', desc: 'Deep cleanse, exfoliate and hydrate for instantly radiant, healthy-looking skin.' },
    { icon: 'Gem', title: 'Anti-Ageing & Fillers', desc: 'Botox, fillers and skin boosters that soften fine lines while keeping you looking like you.' },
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
  aesthetic: [
    { icon: 'Gem', title: 'LED Light Therapy', desc: 'Celluma LED therapy for acne, ageing and pain — non-invasive and deeply rejuvenating.' },
    { icon: 'Sparkles', title: 'Chemical Peels', desc: 'Medical-grade peels for radiant, even-toned and smooth skin in just a few sessions.' },
    { icon: 'Droplets', title: 'Skin Boosters', desc: 'Hyaluronic acid boosters for deep hydration, plumpness and a natural glow.' },
  ],
}

export const reasons = [
  { icon: 'BadgeCheck', title: 'Board-Certified Dermatologist', desc: 'Dr. Naveena is a qualified, board-certified dermatologist with years of clinical experience.' },
  { icon: 'ShieldCheck', title: 'State-of-the-Art Technology', desc: 'Equipped with the latest lasers, Celluma LED therapy and medical-grade devices.' },
  { icon: 'HandHeart', title: 'Personalised Care', desc: 'No cookie-cutter treatments. Every plan is tailored to your unique skin type and goals.' },
  { icon: 'Award', title: 'Trusted Results', desc: `Loved by ${clinic.reviewCount}+ patients with a ${clinic.rating}★ rating on Google.` },
]

export const steps = [
  { title: 'Book a Visit', desc: 'Call, WhatsApp or use the form below to schedule your slot.' },
  { title: 'Skin / Scalp Analysis', desc: 'Dr. Naveena does a thorough assessment to find the root cause.' },
  { title: 'Custom Plan', desc: 'A clear treatment plan with sessions, timelines and transparent pricing.' },
  { title: 'Glow Up', desc: 'See visible results with regular follow-ups and expert guidance.' },
]

export const doctors = [
  {
    name: 'Dr. Naveena',
    role: 'Founder & Chief Dermatologist',
    qual: 'Board-Certified Dermatologist',
    exp: 'Skin | Hair | Aesthetic Care',
    initials: 'DN',
  },
]

export const testimonials = [
  { name: 'Priya S.', treatment: 'Acne Scar Treatment', text: 'After years of struggling with acne scars, Dr. Naveena helped me get clear, smooth skin in just a few sessions. She explains everything so patiently!' },
  { name: 'Rahul M.', treatment: 'PRP Hair Therapy', text: 'My hair fall was getting worse by the day. After PRP sessions at this clinic, the difference is incredible. Very professional and hygienic.' },
  { name: 'Divya K.', treatment: 'Pigmentation', text: 'The clinic has such a calming vibe. Dr. Naveena really knows her stuff — my melasma is so much lighter now. Highly recommend!' },
  { name: 'Arjun P.', treatment: 'Laser Hair Reduction', text: 'Comfortable sessions and transparent pricing. The team made me feel at ease from the very first visit. Great experience overall.' },
]

export const faqs = [
  { q: 'Do I need an appointment for a consultation?', a: 'Walk-ins are welcome, but booking ahead guarantees your slot and minimises waiting time. You can book via call, WhatsApp or the form on this page.' },
  { q: 'Are the treatments safe for Indian skin types?', a: 'Absolutely. Dr. Naveena selects lasers, peels and settings specifically suited to Indian skin to minimise side effects such as post-inflammatory pigmentation.' },
  { q: 'How many sessions will I need?', a: 'It depends on your concern and skin type. After your consultation, the doctor will give you a clear plan with the expected number of sessions and timeline.' },
  { q: 'Is PRP hair treatment painful?', a: 'Most patients feel only mild discomfort. We use numbing cream to keep the procedure comfortable, and you can resume normal activities the same day.' },
  { q: 'What is Celluma LED therapy?', a: 'Celluma is an FDA-cleared LED light therapy device that treats acne, fine lines and pain. It is non-invasive, painless and shows results over a course of sessions.' },
  { q: 'Do you offer treatments for men?', a: 'Yes! We treat men and women for hair loss, acne, pigmentation, laser hair reduction, anti-ageing and more.' },
]
