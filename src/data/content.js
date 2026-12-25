export const SOLUTIONS = [
  {
    id: 'prosthetics',
    code: '01',
    label: 'Prosthetics',
    short: 'Artificial Limbs',
    metric: 'BK · AK · UL',
    status: 'Precision Active',
    headline: 'Custom lower & upper-limb prosthetics',
    copy: 'Individually contoured sockets, dynamic energy-return feet, and balanced alignment built around everyday walking, stairs, and active life.',
    bullets: [
      'Below-knee (BK) & above-knee (AK) systems',
      'Partial foot & hip disarticulation builds',
      'Upper-limb & bionic/myoelectric options',
      'Pediatric & sports-ready designs',
    ],
    flow: 'Evaluation → Trial socket fit → Dynamic gait alignment',
  },
  {
    id: 'orthotics',
    code: '02',
    label: 'Orthotics',
    short: 'Braces & Support',
    metric: 'AFO · KAFO',
    status: 'Joint Stabilized',
    headline: 'Low-profile alignment & joint bracing',
    copy: 'Engineered ankle, knee, upper-limb, and spinal supports that offload painful joints, correct posture, and slip cleanly inside daily wear.',
    bullets: [
      'Ankle-Foot Orthoses (AFO) & hinged braces',
      'Knee-Ankle-Foot Orthoses (KAFO)',
      'Wrist, elbow & shoulder support splints',
      'Spinal corsets & posture correction',
    ],
    flow: 'Biomechanical exam → Custom contour → Comfort clearance check',
  },
  {
    id: 'footcare',
    code: '03',
    label: 'Footcare',
    short: 'Gait & Insoles',
    metric: 'EVA · CARBON',
    status: 'Pressure Mapped',
    headline: 'Mapped insoles & protective footwear',
    copy: 'Clinical posture and plantar pressure evaluation translated into layered custom insoles that relieve heel pain, flat-foot fatigue, and diabetic load.',
    bullets: [
      'Static & dynamic plantar pressure mapping',
      'Custom dual-density orthotic insoles',
      'Plantar fasciitis & heel-spur offloading',
      'Diabetic & protective therapeutic shoes',
    ],
    flow: 'Foot & gait mapping → Layered insole build → Shoe fit verify',
  },
  {
    id: 'silicone',
    code: '04',
    label: 'Silicone',
    short: 'Cosmetic Craft',
    metric: 'HD · TINTED',
    status: 'Color Matched',
    headline: 'Natural medical-grade silicone restoration',
    copy: 'Hand-tinted translucent silicone restorations matched closely to natural skin hue, contour, and matte texture for renewed everyday confidence.',
    bullets: [
      'Partial & full finger restorations',
      'Partial hand & cosmetic foot sleeves',
      'Ear & subtle facial restorations',
      'Multi-layer pigment & texture matching',
    ],
    flow: 'Mirror impression → Custom skin tinting → Seamless edge fit',
  },
]

export const ECLIPSE_PILLARS = [
  { id: 'prosthetics', label: 'Prosthetics', detail: 'Custom limbs built for daily comfort', icon: 'limb' },
  { id: 'orthotics', label: 'Orthotics', detail: 'AFO, KAFO & spinal stability', icon: 'brace' },
  { id: 'footcare', label: 'Footcare', detail: 'Pressure-mapped custom insoles', icon: 'foot' },
  { id: 'silicone', label: 'Silicone', detail: 'Natural skin-matched restoration', icon: 'hand' },
  { id: 'home-visit', label: 'Home Visits', detail: 'Doorstep clinical evaluations', icon: 'home' },
]

export const FEATURE_CARDS = [
  {
    id: 'card-fit',
    title: 'Anatomical Fit First',
    copy: 'Every socket, brace, and insole is mapped to your body rather than adapted from generic templates—protecting skin comfort through full days.',
    accent: 'Prosthetics & Orthotics',
  },
  {
    id: 'card-continuity',
    title: 'Follow-Up That Stays With You',
    copy: 'Bodies recover, strengthen, and grow. Scheduled liner changes, realignment checks, and gait refinements keep movement effortless long-term.',
    accent: 'Rehab & Adjustments',
  },
]

export const FAQS = [
  {
    q: 'Do I need a doctor’s prescription for an assessment?',
    a: 'No prescription is needed to book an initial evaluation. If you already have reports, imaging, or physiotherapy notes, bring them along so our plan aligns seamlessly.',
  },
  {
    q: 'Do you provide home-visit consultations?',
    a: 'Yes. For post-operative patients, seniors, or anyone with limited mobility, we coordinate doorstep assessments to take measurements in the space you live and walk in.',
  },
  {
    q: 'How long does a custom fitting take?',
    a: 'Custom insoles and simpler orthoses are completed faster, while prostheses and silicone restorations include trial check-fittings so comfort, balance, and finish are verified first.',
  },
  {
    q: 'What happens if the fit changes over time?',
    a: 'Volume shifts, strength gains, and growth in children are normal. We schedule follow-up reviews for liner updates, minor realignment, and padding refinements.',
  },
]
