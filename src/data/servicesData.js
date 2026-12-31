import aboutMainImg from '../assets/about-main-4k.jpg'
import aboutMissionImg from '../assets/about-mission-4k.jpg'
import aboutVisionImg from '../assets/about-vision-4k.jpg'
import clinicalProstheticsImg from '../assets/clinical-prosthetics.jpg'
import clinicalOrthoticsImg from '../assets/clinical-orthotics.jpg'
import clinicalFootcareImg from '../assets/clinical-footcare.jpg'

export const WA_PHONE = '919424526821'
export const DISPLAY_PHONE = '+91 9424526821'

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(message)}`
}

export const SERVICES = [
  {
    id: 'prosthetics',
    path: '/services/prosthetics',
    index: '01',
    shortTitle: 'Prosthetics',
    title: 'Prosthetics',
    eyebrow: 'Upper & Lower Limb Solutions',
    headline: 'Custom prosthetic limbs built for balance and daily freedom.',
    description:
      'Every prosthesis at Zonortho is measured, aligned, and fitted around your anatomy and activity level — from comfortable everyday walking legs to lightweight carbon-fiber active and upper-limb solutions.',
    heroImage: clinicalProstheticsImg,
    heroAlt:
      'Indian prosthetist inspecting and adjusting a carbon-fiber below-knee prosthetic leg for a patient in a bright modern clinic',
    heroAspect: 'aspect-[3/4] max-h-[520px]',
    secondaryImage: aboutMainImg,
    accentHex: '#1d5fd6',
    dotClass: 'bg-[#1d5fd6]',
    badgeClass: 'border-[#1d5fd6]/20 bg-[#eff6ff] text-[#1d5fd6]',
    textAccentClass: 'text-[#1d5fd6]',
    buttonClass: 'bg-[#1d5fd6] hover:bg-[#0f172a] shadow-[0_10px_24px_rgba(29,95,214,0.26)]',
    barGradientClass: 'bg-[linear-gradient(90deg,#1d5fd6,#60a5fa)]',
    borderHoverClass: 'hover:border-[#1d5fd6]/35',
    softCardClass: 'border-[#1d5fd6]/15 bg-[#eff6ff]/70',
    benefits: [
      {
        title: 'Anatomical Socket Fit',
        copy: 'Custom-cast sockets designed to distribute weight evenly and protect sensitive skin.',
      },
      {
        title: 'Lightweight Strength',
        copy: 'Durable modular components using carbon-fiber and titanium-grade pylons for easy walking.',
      },
      {
        title: 'Long-Term Alignment',
        copy: 'Ongoing follow-up checks, liners, stump socks, and comfort tuning as your stride improves.',
      },
    ],
    products: [
      {
        code: 'PR-01',
        name: 'Below Knee Prosthesis (BK)',
        shortDesc:
          'Custom transtibial prosthetic leg designed for stable weight-bearing, smooth ankle roll-over, and comfortable everyday walking.',
        bestFor: 'Below-knee amputees (daily indoor & outdoor use)',
        features: ['Custom Socket', 'Modular Pylon', 'Shock-Absorbing Foot'],
      },
      {
        code: 'PR-02',
        name: 'Above Knee Prosthesis (AK)',
        shortDesc:
          'Complete transfemoral system pairing a contoured socket with a reliable prosthetic knee joint for safe, controlled stride.',
        bestFor: 'Above-knee amputees seeking steady mobility',
        features: ['Controlled Knee Joint', 'Balanced Alignment', 'Durable Build'],
      },
      {
        code: 'PR-03',
        name: 'Modular Prosthetic Foot',
        shortDesc:
          'Responsive everyday and high-activity prosthetic feet that adapt smoothly to uneven roads, stairs, and longer walks.',
        bestFor: 'Smooth heel-to-toe transition & footwear comfort',
        features: ['Energy Return', 'Multi-Surface Grip', 'Lightweight Core'],
      },
      {
        code: 'PR-04',
        name: 'Prosthetic Knee Joint',
        shortDesc:
          'Precision single-axis, polycentric, and pneumatic knee mechanisms matched to your stability needs and walking speed.',
        bestFor: 'Safety, flexion smoothness & stair stability',
        features: ['Stability Lock', 'Smooth Swing', 'Low Maintenance'],
      },
      {
        code: 'PR-05',
        name: 'Artificial Hand (Upper Limb)',
        shortDesc:
          'Functional mechanical, myoelectric, and cosmetic upper-limb prostheses crafted to assist daily grip and confidence.',
        bestFor: 'Below-elbow & above-elbow upper-limb needs',
        features: ['Natural Contour', 'Secure Fit', 'Daily Task Support'],
      },
      {
        code: 'PR-06',
        name: 'Sports Prosthetics',
        shortDesc:
          'High-resilience carbon-fiber running blades and active limbs engineered for impact absorption and energetic movement.',
        bestFor: 'Running, fitness training & active lifestyles',
        features: ['Carbon Blade', 'High Impact Flex', 'Lightweight Frame'],
      },
    ],
    faqs: [
      {
        q: 'How is the right prosthesis selected for me?',
        a: 'We evaluate your limb shape, skin condition, balance, daily routine, and mobility goals during a one-on-one consultation before recommending suitable socket and component options.',
      },
      {
        q: 'Can I get follow-up adjustments after fitting?',
        a: 'Yes. As your residual limb settles and walking confidence grows, we provide alignment tuning, liner replacements, and stump socks at our Ratlam clinic.',
      },
      {
        q: 'Do you offer home-visit evaluations for prosthetic patients?',
        a: 'Yes — home visits can be arranged in Namli, Ratlam, and nearby areas for patients who find travelling difficult.',
      },
    ],
  },
  {
    id: 'orthotics',
    path: '/services/orthotics',
    index: '02',
    shortTitle: 'Orthotics',
    title: 'Orthotics',
    eyebrow: 'Joint Support & Spinal Bracing',
    headline: 'Precision braces designed to stabilise, align, and relieve pain.',
    description:
      'From custom ankle-foot orthoses (AFO) and KAFO calipers to hinged knee and spinal braces, our orthotic devices support healing joints, improve posture, and restore safer movement.',
    heroImage: clinicalOrthoticsImg,
    heroAlt:
      'Orthotist specialist fitting a lightweight hinged knee brace and ankle-foot orthosis onto a smiling patient inside a sunlit clinic',
    heroAspect: 'aspect-[3/4] max-h-[520px]',
    secondaryImage: aboutVisionImg,
    accentHex: '#1d5fd6',
    dotClass: 'bg-[#1d5fd6]',
    badgeClass: 'border-[#1d5fd6]/15 bg-[#eef4ff] text-[#1d5fd6]',
    textAccentClass: 'text-[#1d5fd6]',
    buttonClass: 'bg-[#1d5fd6] hover:bg-[#0f172a] shadow-[0_10px_24px_rgba(29,95,214,0.24)]',
    barGradientClass: 'bg-[linear-gradient(90deg,#1d5fd6,#60a5fa)]',
    borderHoverClass: 'hover:border-[#1d5fd6]/35',
    softCardClass: 'border-slate-200/90 bg-[#f8fafc]',
    benefits: [
      {
        title: 'Custom-Moulded Support',
        copy: 'Each brace is contoured accurately to hold the joint safely without uncomfortable pressure points.',
      },
      {
        title: 'Improved Gait & Posture',
        copy: 'Helps correct foot drop, knee instability, and spinal loading during standing and walking.',
      },
      {
        title: 'Breathable Daily Wear',
        copy: 'Lightweight, skin-friendly padding and easy strap closures designed for everyday comfort.',
      },
    ],
    products: [
      {
        code: 'OR-01',
        name: 'Ankle Foot Orthosis (AFO)',
        shortDesc:
          'Custom thermoplastic or carbon-fiber AFO supporting ankle alignment, clearing toes during swing phase, and reducing tripping.',
        bestFor: 'Foot drop, post-stroke rehab & ankle instability',
        features: ['Lightweight Shell', 'Fits Inside Shoes', 'Secure Straps'],
      },
      {
        code: 'OR-02',
        name: 'Knee Ankle Foot Orthosis (KAFO)',
        shortDesc:
          'Full-length lower-limb brace stabilising knee, ankle, and foot together with smooth locking or hinged joint control.',
        bestFor: 'Quadriceps weakness, polio recovery & stability',
        features: ['Full-Leg Support', 'Durable Hinges', 'Padded Cuffs'],
      },
      {
        code: 'OR-03',
        name: 'Hip KAFO (HKAFO)',
        shortDesc:
          'Comprehensive hip-to-foot orthotic system providing pelvic control and aligned standing posture for complex mobility needs.',
        bestFor: 'Severe lower-limb weakness & assisted standing',
        features: ['Pelvic Control', 'Custom Joints', 'Guided Alignment'],
      },
      {
        code: 'OR-04',
        name: 'Hinged Knee Brace',
        shortDesc:
          'Targeted medial-lateral stabilisation for injured, arthritic, or post-surgical knees while preserving comfortable flexion.',
        bestFor: 'Ligament injury, osteoarthritis & recovery',
        features: ['Side Stabilisers', 'Adjustable Straps', 'Breathable Liner'],
      },
      {
        code: 'OR-05',
        name: 'Spinal Braces (LSO / TLSO)',
        shortDesc:
          'Rigid and semi-rigid lumbar and thoraco-lumbar supports crafted to offload spinal segments and guide safe posture.',
        bestFor: 'Disc injury, spinal trauma & post-op support',
        features: ['Contoured Frame', 'Even Compression', 'All-Day Comfort'],
      },
      {
        code: 'OR-06',
        name: 'Cervical Collar & Wrist Splints',
        shortDesc:
          'Supportive neck collars, lumbar belts, and custom wrist/hand splints for immobilisation, pain relief, and tendon protection.',
        bestFor: 'Neck strain, carpal tunnel & fracture rehab',
        features: ['Soft Padding', 'Ergonomic Fit', 'Easy Adjustment'],
      },
    ],
    faqs: [
      {
        q: 'Can an AFO brace fit inside regular footwear?',
        a: 'In most cases yes — we measure your shoe size during fitting and recommend roomy, supportive footwear so the brace sits comfortably.',
      },
      {
        q: 'Do you fabricate braces for both children and adults?',
        a: 'Yes, we custom-fit pediatric and adult orthoses (including colorful pediatric AFO options when preferred) with growth follow-ups.',
      },
      {
        q: 'Should I bring my doctor’s prescription?',
        a: 'If you have a prescription, X-ray, or physiotherapy note, bringing it helps us match the exact angle and support level advised.',
      },
    ],
  },
  {
    id: 'foot-care',
    path: '/services/foot-care',
    index: '03',
    shortTitle: 'Foot Care',
    title: 'Foot Care',
    eyebrow: 'Diabetic Footcare & Custom Orthotics',
    headline: 'Pressure-relieving footcare built for steady, pain-free steps.',
    description:
      'Protect sensitive feet and relieve heel, arch, or forefoot strain with custom-moulded insoles, diabetic offloading orthotics, and supportive everyday footwear guidance.',
    heroImage: clinicalFootcareImg,
    heroAlt:
      'Confident Indian adult walking comfortably along a bright physiotherapy corridor wearing supportive custom orthopedic footwear',
    heroAspect: 'aspect-[3/4] max-h-[520px]',
    secondaryImage: aboutMissionImg,
    accentHex: '#1d5fd6',
    dotClass: 'bg-[#1d5fd6]',
    badgeClass: 'border-[#1d5fd6]/15 bg-[#eef4ff] text-[#1d5fd6]',
    textAccentClass: 'text-[#1d5fd6]',
    buttonClass: 'bg-[#1d5fd6] hover:bg-[#0f172a] shadow-[0_10px_24px_rgba(29,95,214,0.24)]',
    barGradientClass: 'bg-[linear-gradient(90deg,#1d5fd6,#60a5fa)]',
    borderHoverClass: 'hover:border-[#1d5fd6]/35',
    softCardClass: 'border-slate-200/90 bg-[#f8fafc]',
    benefits: [
      {
        title: 'Even Pressure Distribution',
        copy: 'Reduces peak pressure under heels and metatarsal heads to help prevent soreness and calluses.',
      },
      {
        title: 'Diabetic Skin Protection',
        copy: 'Soft, low-friction top covers help minimise rubbing for neuropathy-sensitive feet.',
      },
      {
        title: 'All-Day Arch Alignment',
        copy: 'Tailored arch contouring eases fatigue during prolonged standing, walking, or sports.',
      },
    ],
    products: [
      {
        code: 'FC-01',
        name: 'Diabetic Foot Orthotics',
        shortDesc:
          'Multi-density cushioning insoles designed to offload high-pressure areas and safeguard delicate diabetic feet during daily walking.',
        bestFor: 'Diabetic neuropathy & pressure-ulcer prevention',
        features: ['Soft Top Layer', 'Pressure Offloading', 'Low-Friction Fit'],
      },
      {
        code: 'FC-02',
        name: 'Custom Orthotic Insoles',
        shortDesc:
          'Foot-shape moulded insoles supporting natural longitudinal and transverse arches for balanced weight distribution.',
        bestFor: 'Flat feet, high arches & standing fatigue',
        features: ['Custom Moulded', 'Shock Absorption', 'Trim-to-Fit'],
      },
      {
        code: 'FC-03',
        name: 'Plantar Fasciitis Orthotics',
        shortDesc:
          'Deep heel-cup insoles with targeted arch lift that calm plantar fascia tension and ease morning heel pain.',
        bestFor: 'Heel spurs, arch ache & plantar fasciitis',
        features: ['Deep Heel Cup', 'Arch Relief', 'Cushioned Heel'],
      },
      {
        code: 'FC-04',
        name: 'Therapeutic Diabetic Footwear',
        shortDesc:
          'Wide toe-box, seam-free interior shoes engineered to accommodate custom insoles without pinching or rubbing.',
        bestFor: 'Daily diabetic protection & swollen feet',
        features: ['Wide Toe Box', 'Seamless Lining', 'Non-Slip Sole'],
      },
      {
        code: 'FC-05',
        name: 'Sports Orthotic Insoles',
        shortDesc:
          'Dynamic energy-absorbing insoles built to stabilise foot alignment and absorb repetitive impact during active movement.',
        bestFor: 'Running, brisk walking & long shifts',
        features: ['Impact Cushion', 'Breathable Mesh', 'Dynamic Support'],
      },
      {
        code: 'FC-06',
        name: 'Silicone Arch & Heel Pads',
        shortDesc:
          'Targeted medical-grade silicone heel cups, toe separators, and metatarsal pads for focused spot cushioning.',
        bestFor: 'Corns, bunions, heel cracks & metatarsalgia',
        features: ['Washable Silicone', 'Instant Cushion', 'Slim Profile'],
      },
    ],
    faqs: [
      {
        q: 'How are custom diabetic insoles different from regular store insoles?',
        a: 'Store insoles offer generic foam cushioning. Custom diabetic orthotics are shaped to your exact foot profile using layered densities that actively offload vulnerable high-pressure spots.',
      },
      {
        q: 'How often should diabetic insoles be checked or replaced?',
        a: 'With daily use, cushioning gradually compresses. We recommend checking wear patterns periodically and replacing top covers or insoles when support reduces.',
      },
      {
        q: 'Can insoles help with morning heel pain?',
        a: 'Yes — properly contoured arch support with a cushioned heel cup reduces strain on the plantar fascia during standing and walking.',
      },
    ],
  },
  {
    id: 'silicone-restoration',
    path: '/services/silicone-restoration',
    index: '04',
    shortTitle: 'Silicone Restoration',
    title: 'Silicone Cosmetic Restoration',
    eyebrow: 'Lifelike Custom Prosthetic Artistry',
    headline: 'Natural-looking silicone restorations crafted to match you.',
    description:
      'High-definition, medical-grade silicone restorations colour-matched to your natural skin tone — gently restoring partial hands, fingers, toes, feet, and facial contours with comfort and dignity.',
    heroImage: aboutVisionImg,
    heroAlt:
      'Precision prosthetic engineering showcasing natural craftsmanship on a dark studio background',
    heroAspect: 'aspect-[16/10]',
    secondaryImage: clinicalProstheticsImg,
    accentHex: '#1d5fd6',
    dotClass: 'bg-[#1d5fd6]',
    badgeClass: 'border-[#1d5fd6]/15 bg-[#eef4ff] text-[#1d5fd6]',
    textAccentClass: 'text-[#1d5fd6]',
    buttonClass: 'bg-[#1d5fd6] hover:bg-[#0f172a] shadow-[0_10px_24px_rgba(29,95,214,0.24)]',
    barGradientClass: 'bg-[linear-gradient(90deg,#1d5fd6,#60a5fa)]',
    borderHoverClass: 'hover:border-[#1d5fd6]/35',
    softCardClass: 'border-slate-200/90 bg-[#f8fafc]',
    benefits: [
      {
        title: 'Skin-Tone Colour Matching',
        copy: 'Each piece is hand-tinted using layered medical silicone to blend naturally with your unique complexion.',
      },
      {
        title: 'Soft Suction Retention',
        copy: 'Feather-light, flexible margins conform smoothly without bulky harnesses or tight straps.',
      },
      {
        title: 'Everyday Confidence',
        copy: 'Realistic nail detailing, creases, and contours crafted to look natural up close and feel gentle on skin.',
      },
    ],
    products: [
      {
        code: 'SR-01',
        name: 'Silicone Finger Prosthesis',
        shortDesc:
          'Individually sculpted partial or full finger restoration using vacuum-fit skin-tone silicone with natural nail beds.',
        bestFor: 'Single or multiple finger amputations',
        features: ['Colour Matched', 'Acrylic Nail Detail', 'Secure Suction Fit'],
      },
      {
        code: 'SR-02',
        name: 'Silicone Partial Hand Restoration',
        shortDesc:
          'Custom-contoured hand and palm silicone prosthesis providing natural appearance and gentle passive opposition support.',
        bestFor: 'Partial hand & metacarpal-level restoration',
        features: ['Medical Silicone', 'Feather-Light', 'Natural Flex'],
      },
      {
        code: 'SR-03',
        name: 'Silicone Partial Foot Prosthesis',
        shortDesc:
          'Flexible forefoot and partial-foot silicone restoration that improves shoe fit, balance, and natural cosmetic appearance.',
        bestFor: 'Chopart, Lisfranc & transmetatarsal levels',
        features: ['Improves Shoe Fit', 'Soft Cushioning', 'Washable Material'],
      },
      {
        code: 'SR-04',
        name: 'Silicone Toe Restoration',
        shortDesc:
          'Discreet custom toe prostheses shaped to prevent adjacent toe drift and restore natural appearance inside open footwear.',
        bestFor: 'Single or multiple toe restoration',
        features: ['Open-Shoe Friendly', 'Skin-Tone Blend', 'Soft Flexible Edge'],
      },
      {
        code: 'SR-05',
        name: 'Cosmetic Ear Prosthesis',
        shortDesc:
          'Bespoke external ear restoration mirrored delicately from your natural anatomy for balanced symmetry and comfort.',
        bestFor: 'Congenital or post-injury auricular restoration',
        features: ['Mirrored Detail', 'Ultra-Light', 'Gentle Skin Safe'],
      },
      {
        code: 'SR-06',
        name: 'High-Definition Cosmetic Gloves',
        shortDesc:
          'Protective multi-layer silicone cosmetic covers fitted over mechanical or myoelectric prosthetic hands for lifelike finish.',
        bestFor: 'Enhancing existing upper-limb prostheses',
        features: ['Stain Resistant', 'Fine Skin Texture', 'Easy Replacement'],
      },
    ],
    faqs: [
      {
        q: 'How closely will the silicone match my skin tone?',
        a: 'We mix medical-grade pigments in person under natural light to match your base tone, knuckles, and nail hues as closely as possible.',
      },
      {
        q: 'How do I clean and care for a silicone restoration?',
        a: 'Gentle daily rinsing with mild soap and lukewarm water keeps the silicone fresh and supple. Avoid sharp objects, strong dyes, and harsh solvents.',
      },
      {
        q: 'Can I wear a silicone finger or partial foot comfortably every day?',
        a: 'Yes — custom suction-fit restorations are flexible, soft against the skin, and designed for comfortable daily wear.',
      },
    ],
  },
]

export const ALL_PRODUCTS = SERVICES.flatMap((service) =>
  service.products.map((product) => ({
    ...product,
    serviceId: service.id,
    serviceTitle: service.shortTitle,
    servicePath: service.path,
    dotClass: service.dotClass,
    badgeClass: service.badgeClass,
    textAccentClass: service.textAccentClass,
    barGradientClass: service.barGradientClass,
    borderHoverClass: service.borderHoverClass,
  })),
)

export function getServiceByPath(pathname) {
  return SERVICES.find((s) => s.path === pathname) ?? null
}

export function getProductByPath(pathname) {
  return ALL_PRODUCTS.find(
    (product) => `/products/${product.code.toLowerCase()}` === pathname,
  ) ?? null
}
