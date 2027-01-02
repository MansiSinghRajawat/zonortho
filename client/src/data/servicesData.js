import orthoticsHeroStudioImg from '../assets/orthotics-hero-studio.jpg'
import footCareHeroStudioImg from '../assets/foot-care-hero-studio.jpg'
import siliconeRestorationHeroImg from '../assets/silicone-restoration-hero.jpg'
import orthopedicSupportsHeroImg from '../assets/Orthopedic Products on Stone Pedestals.png'
import prostheticsHeroWorkshopImg from '../assets/prosthetics-hero-workshop.jpg'
import bkProsthesisImg from '../assets/product-bk-prosthesis.jpg'
import akProsthesisImg from '../assets/product-ak-prosthesis.jpg'
import prostheticFootImg from '../assets/product-prosthetic-foot.png'
import prostheticKneeImg from '../assets/product-knee-joint.png'
import prostheticArmImg from '../assets/product-prosthetic-arm.png'
import runningBladeImg from '../assets/product-running-blade.png'
import afoImg from '../assets/product-afo.png'
import kafoImg from '../assets/product-kafo.png'
import hkafoImg from '../assets/product-hkafo.png'
import kneeBraceImg from '../assets/product-knee-brace.png'
import spinalBraceImg from '../assets/product-spinal-brace.png'
import collarSplintImg from '../assets/product-collar-splint.png'
import diabeticOffloadingImg from '../assets/product-diabetic-offloading.png'
import customInsolesImg from '../assets/product-custom-insoles.png'
import plantarInsolesImg from '../assets/product-plantar-insoles.png'
import diabeticShoeImg from '../assets/product-diabetic-shoe.png'
import sportsInsolesImg from '../assets/product-sports-insoles.png'
import siliconePadsImg from '../assets/product-silicone-pads.png'
import siliconeFingerImg from '../assets/product-silicone-finger.png'
import siliconeHandImg from '../assets/product-silicone-hand.png'
import siliconeFootImg from '../assets/product-silicone-foot.png'
import siliconeToeImg from '../assets/product-silicone-toe.png'
import kneeSleeveImg from '../assets/product-knee-sleeve.png'
import hingedKneeImg from '../assets/product-hinged-knee.png'
import kneeImmobiliserImg from '../assets/product-knee-immobiliser.png'
import oaKneeBraceImg from '../assets/product-oa-knee-brace.png'
import lumbarBeltImg from '../assets/product-lumbar-belt.png'
import sacroLumbarBeltImg from '../assets/product-sacro-lumbar-belt.png'
import softCollarImg from '../assets/product-soft-collar.png'
import rigidCollarImg from '../assets/product-rigid-collar.png'
import elbowSupportImg from '../assets/product-elbow-support.png'
import wristSplintImg from '../assets/product-wrist-splint.png'
import thumbSpicaImg from '../assets/product-thumb-spica.png'
import armSlingImg from '../assets/product-arm-sling.png'
import ankleBraceImg from '../assets/product-ankle-brace.png'
import readyAfoImg from '../assets/product-ready-afo.png'
import archInsolesImg from '../assets/product-arch-insoles.png'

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
    heroImage: prostheticsHeroWorkshopImg,
    heroAlt:
      'Below-knee carbon-fiber prosthesis, above-knee ivory-socket prosthesis, carbon running blade, and bionic prosthetic hand arranged on a sunlit oak clinic workbench',
    heroAspect: 'aspect-[3/4] max-h-[520px]',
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
        name: 'Below-Knee Prosthesis (Transtibial)',
        image: bkProsthesisImg,
        shortDesc:
          'Custom transtibial prosthetic leg built with a contoured socket, modular pylon, and activity-matched foot for stable everyday walking.',
        bestFor: 'Below-knee (transtibial) amputations for daily indoor & outdoor walking',
        features: ['Custom Socket', 'Modular Pylon', 'Activity-Matched Foot'],
        clinicalNote:
          'Socket design, suspension method (liner, sleeve, or strap), and foot stiffness are selected based on limb shape, skin health, and daily walking distance.',
      },
      {
        code: 'PR-02',
        name: 'Above-Knee Prosthesis (Transfemoral)',
        image: akProsthesisImg,
        shortDesc:
          'Complete transfemoral system pairing a contoured thigh socket with a knee joint and foot chosen for stance safety and smooth stride.',
        bestFor: 'Above-knee (transfemoral) amputations requiring balanced knee control',
        features: ['Custom Socket', 'Controlled Knee Joint', 'Balanced Alignment'],
        clinicalNote:
          'Component selection balances stance-phase safety against walking energy cost, matched to your hip strength, balance, and terrain.',
      },
      {
        code: 'PR-03',
        name: 'Modular Prosthetic Foot',
        image: prostheticFootImg,
        shortDesc:
          'Activity-matched SACH, single-axis, multi-axis, and carbon-fiber energy-storing (ESAR) feet designed for stable roll-over and varied terrain.',
        bestFor: 'Smooth heel-to-toe transition matched to walking speed & terrain',
        features: ['Energy Return', 'Multi-Axis Options', 'Lightweight Build'],
        clinicalNote:
          'Modular pyramid adapters allow alignment tuning and foot upgrades as rehabilitation progresses. Foot stiffness is matched to body weight and impact level.',
      },
      {
        code: 'PR-04',
        name: 'Prosthetic Knee Joint',
        image: prostheticKneeImg,
        shortDesc:
          'Single-axis, manual-locking, weight-activated brake, polycentric, pneumatic, and hydraulic knee joints matched to stability needs and cadence.',
        bestFor: 'Stance safety, controlled swing phase & variable walking speeds',
        features: ['Stance Stability', 'Controlled Swing', 'Low Maintenance'],
        clinicalNote:
          'Lower-activity users typically benefit from locked or braking stance safety, while active community ambulators benefit from polycentric, pneumatic, or hydraulic swing control.',
      },
      {
        code: 'PR-05',
        name: 'Upper-Limb Prosthesis (Artificial Hand)',
        image: prostheticArmImg,
        shortDesc:
          'Transradial (below-elbow) and transhumeral (above-elbow) options covering cosmetic, body-powered, and myoelectric hands matched on assessment.',
        bestFor: 'Below-elbow & above-elbow upper-limb needs (confirmed on assessment)',
        features: ['Custom Socket', 'Grip or Cosmetic', 'Secure Suspension'],
        clinicalNote:
          'Below-elbow and above-elbow systems use different wrist, elbow, and terminal-device setups. Availability of advanced myoelectric units is confirmed individually.',
      },
      {
        code: 'PR-06',
        name: 'Sports Prosthesis (Running Blade)',
        image: runningBladeImg,
        shortDesc:
          'Carbon-fiber running-specific blades engineered for forefoot propulsion in athletic training — used separately from an everyday walking leg.',
        bestFor: 'Track, running & fitness training (not designed for everyday standing)',
        features: ['Carbon-Fiber Blade', 'High-Impact Flex', 'Activity-Specific'],
        clinicalNote:
          'Because running blades lack a heel and flat rollover geometry, they are prescribed strictly for athletic use alongside a separate everyday walking prosthesis.',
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
    heroImage: orthoticsHeroStudioImg,
    heroAlt:
      'Custom ivory ankle-foot orthosis, perforated TLSO spinal brace, charcoal bilateral hinged knee brace, and wrist-hand splint arranged on warm limestone',
    heroAspect: 'aspect-[3/4] max-h-[520px]',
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
        name: 'Ankle-Foot Orthosis (AFO)',
        image: afoImg,
        shortDesc:
          'Custom thermoplastic or carbon-fiber AFO supporting ankle alignment, assisting toe clearance in swing phase, and reducing tripping risk.',
        bestFor: 'Foot drop, post-stroke rehab & ankle instability',
        features: ['Custom-Moulded Shell', 'Shoe-Friendly Profile', 'Secure Straps'],
        clinicalNote:
          'Trim lines and stiffness are set to match your ankle control needs. Most AFOs fit best inside roomy, supportive lace-up or extra-depth footwear.',
      },
      {
        code: 'OR-02',
        name: 'Knee-Ankle-Foot Orthosis (KAFO)',
        image: kafoImg,
        shortDesc:
          'Full-length lower-limb brace spanning knee, ankle, and foot with locking, hinged, or stance-control joints for safer standing and walking.',
        bestFor: 'Quadriceps weakness, post-polio recovery & knee-ankle instability',
        features: ['Full-Leg Support', 'Locking / Hinged Joints', 'Padded Cuffs'],
        clinicalNote:
          'Joint selection (drop-lock, ring-lock, or stance-control) is guided by muscle strength, knee contracture status, and prescription advice.',
      },
      {
        code: 'OR-03',
        name: 'Hip-Knee-Ankle-Foot Orthosis (HKAFO)',
        image: hkafoImg,
        shortDesc:
          'Comprehensive hip-to-foot orthosis with pelvic band and joint control providing aligned posture for standing and guided therapeutic mobility.',
        bestFor: 'Severe lower-limb weakness & assisted standing balance',
        features: ['Pelvic Band Control', 'Custom Joints', 'Postural Alignment'],
        clinicalNote:
          'Used primarily for complex neuromuscular weakness or spinal cord rehabilitation in coordination with a physician or physiotherapist.',
      },
      {
        code: 'OR-04',
        name: 'Hinged & Unloader Knee Braces',
        image: kneeBraceImg,
        shortDesc:
          'Bilateral hinged braces for ligament stability and range-of-motion control, plus 3-point unloader braces for medial or lateral knee osteoarthritis.',
        bestFor: 'ACL/PCL/MCL instability, post-op rehab & unicompartmental knee OA',
        features: ['Side Hinged Stabilisers', 'OA Unloader Option', 'Breathable Liner'],
        clinicalNote:
          'Ligament braces control side-to-side instability and flexion/extension limits, whereas unloader braces shift weight away from a single arthritic compartment.',
      },
      {
        code: 'OR-05',
        name: 'Spinal Braces (LSO / TLSO) & Lumbar Belts',
        image: spinalBraceImg,
        shortDesc:
          'Rigid and semi-rigid LSO/TLSO braces and lumbar support belts that limit spinal motion, offload healing segments, and support posture.',
        bestFor: 'Low back pain, disc injury, stable spinal fractures & post-op support',
        features: ['Motion Restriction', 'Contoured Frame', 'Adjustable Fit'],
        clinicalNote:
          'LSO supports cover the lumbar-sacral region; TLSO braces extend higher to the thoracic spine for post-operative care, stable fractures, or scoliosis management.',
      },
      {
        code: 'OR-06',
        name: 'Cervical Collar & Wrist-Hand Splints',
        image: collarSplintImg,
        shortDesc:
          'Soft, semi-rigid, and rigid cervical collars plus static or dynamic wrist-hand orthoses (WHO) supporting neutral positioning and tendon rest.',
        bestFor: 'Cervical strain, carpal tunnel syndrome, tendonitis & fracture rehab',
        features: ['Neutral Positioning', 'Soft Padding', 'Ergonomic Fit'],
        clinicalNote:
          'Support rigidity (soft foam vs semi-rigid/rigid immobilization) is matched to your physician’s recommendation and healing stage.',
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
    heroImage: footCareHeroStudioImg,
    heroAlt:
      'Extra-depth diabetic Velcro shoe, custom cork and foam orthotic insoles, offloading sandal, seamless diabetic sock, and silicone heel cup arranged on warm linen',
    heroAspect: 'aspect-[3/4] max-h-[520px]',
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
        name: 'Diabetic Foot Orthotics (Offloading)',
        image: diabeticOffloadingImg,
        shortDesc:
          'Custom total-contact multi-density insoles built to redistribute plantar pressure away from bony prominences and protect neuropathic feet.',
        bestFor: 'Diabetic neuropathy, high-risk feet & pressure-ulcer prevention',
        features: ['Total-Contact Fit', 'Multi-Density Relief', 'Shear-Reducing Top'],
        clinicalNote:
          'Designed around IWGDF offloading principles: soft, low-friction top layers reduce shear while multi-density layers offload high-pressure spots. Active ulcers require physician care before fitting.',
      },
      {
        code: 'FC-02',
        name: 'Custom-Moulded Orthotic Insoles',
        image: customInsolesImg,
        shortDesc:
          'Patient-specific insoles shaped from your foot impression or scan to support natural arches and distribute weight evenly during daily wear.',
        bestFor: 'Flat feet, high arches & prolonged standing fatigue',
        features: ['Custom Cast / Scan', 'Arch Contouring', 'Shock Absorption'],
        clinicalNote:
          'Unlike prefabricated trim-to-fit store insoles, custom-moulded devices are fabricated to your exact foot profile and footwear volume.',
      },
      {
        code: 'FC-03',
        name: 'Plantar Fasciitis Orthotics',
        image: plantarInsolesImg,
        shortDesc:
          'Deep heel-cup insoles with cushioned arch support that ease tension on the plantar fascia; modified gently for patients with diabetes.',
        bestFor: 'Heel pain, plantar fasciitis & non-neuropathic arch strain',
        features: ['Deep Heel Cup', 'Cushioned Heel', 'Gentle Arch Lift'],
        clinicalNote:
          'For patients with diabetic neuropathy, rigid high arches are avoided in favour of softer total-contact cushioning to protect sensitive skin.',
      },
      {
        code: 'FC-04',
        name: 'Therapeutic Diabetic Footwear',
        image: diabeticShoeImg,
        shortDesc:
          'Extra-depth, wide toe-box shoes with a seamless interior lining designed to accommodate custom insoles and reduce friction on sensitive feet.',
        bestFor: 'Diabetic foot protection, foot deformities & accommodating custom insoles',
        features: ['Wide Toe Box', 'Seamless Interior', 'Extra-Depth Fit'],
        clinicalNote:
          'Extra interior depth ensures toes and dorsal skin are not compressed when paired with thick multi-density offloading insoles.',
      },
      {
        code: 'FC-05',
        name: 'Sports & Activity Orthotic Insoles',
        image: sportsInsolesImg,
        shortDesc:
          'Impact-absorbing, breathable insoles engineered to stabilise foot alignment and reduce fatigue during brisk walking, running, and long shifts.',
        bestFor: 'Running, sports impact & prolonged standing shifts',
        features: ['Impact Cushioning', 'Breathable Top Layer', 'Dynamic Stability'],
        clinicalNote:
          'Matched to your footwear type, activity surface, and arch flexibility so support feels responsive without restricting natural toe-off.',
      },
      {
        code: 'FC-06',
        name: 'Silicone Heel & Forefoot Pads',
        image: siliconePadsImg,
        shortDesc:
          'Medical-grade washable silicone heel cups, toe separators, and metatarsal pads providing focused cushioning for painful pressure spots.',
        bestFor: 'Heel pain, corns, bunions & metatarsalgia cushioning',
        features: ['Washable Silicone', 'Targeted Cushion', 'Slim Profile'],
        clinicalNote:
          'Designed for targeted comfort and friction relief inside regular shoes; persistent skin lesions or diabetes-related sores should be evaluated clinically.',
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
    heroImage: siliconeRestorationHeroImg,
    heroAlt:
      'Hollow skin-tone medical silicone prosthetic hand glove on pale linen beside three colour-matched silicone finger prostheses and skin-tone swatch discs',
    heroAspect: 'aspect-[16/10]',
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
        image: siliconeFingerImg,
        shortDesc:
          'Individually sculpted partial or full finger restoration in skin-tone medical silicone, finished with realistic acrylic or hybrid silicone nails.',
        bestFor: 'Single or multiple finger amputations',
        features: ['Colour Matched', 'Custom Nail Detail', 'Suction Retention'],
        clinicalNote:
          'Acrylic nails offer crisp polishable realism, while reinforced silicone/hybrid nails offer greater tear resistance for hands-on daily work.',
      },
      {
        code: 'SR-02',
        name: 'Silicone Partial Hand Restoration',
        image: siliconeHandImg,
        shortDesc:
          'Custom-contoured palm and partial-hand silicone prosthesis designed for lifelike appearance, soft skin protection, and passive support.',
        bestFor: 'Partial hand & metacarpal-level limb differences',
        features: ['Medical Silicone', 'Feather-Light', 'Natural Flex'],
        clinicalNote:
          'Intimate anatomical margins help provide self-suspension while protecting sensitive distal skin during everyday social and light functional tasks.',
      },
      {
        code: 'SR-03',
        name: 'Silicone Partial Foot Prosthesis',
        image: siliconeFootImg,
        shortDesc:
          'Custom silicone partial-foot restoration for transmetatarsal and Lisfranc levels; hybrid rigid carbon shells are advised for complex Chopart fits.',
        bestFor: 'Transmetatarsal, Lisfranc & select Chopart levels (hybrid where needed)',
        features: ['Total-Contact Fit', 'Shear Reduction', 'Hybrid Shell Option'],
        clinicalNote:
          'Transmetatarsal amputations typically do well with silicone slipper sockets. Chopart levels often need a high-profile hybrid shell to control ankle balance and equinus forces.',
      },
      {
        code: 'SR-04',
        name: 'Silicone Toe Prosthesis',
        image: siliconeToeImg,
        shortDesc:
          'Discreet custom silicone toe spacer shaped to help prevent adjacent toe drift, reduce forefoot pressure, and restore natural appearance.',
        bestFor: 'Single or multiple toe amputations (spacing & cosmesis)',
        features: ['Prevents Toe Drift', 'Skin-Tone Blend', 'Flexible Soft Edge'],
        clinicalNote:
          'By physically occupying the surgical gap, a custom toe prosthesis helps keep neighbouring toes aligned and reduces secondary rubbing or crowding inside shoes.',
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

export const SUPPORT_GROUPS = [
  'Knee Supports & Braces',
  'Back, Spine & Neck Supports',
  'Shoulder, Elbow, Wrist & Hand Supports',
  'Ankle & Foot Supports',
]

export const ORTHOPEDIC_SUPPORTS = {
  id: 'orthopedic-supports',
  path: '/services/orthopedic-supports',
  index: '05',
  shortTitle: 'Supports & Braces',
  title: 'Orthopedic Supports & Braces',
  dropdownDesc: 'Knee, spine, neck, upper-limb & ankle braces',
  eyebrow: 'Ready-Made Bracing & Supports',
  headline: 'Everyday supports & braces sized around your movement.',
  description:
    'From elastic knee sleeves, hinged braces, and cervical collars to upper-limb splints and ready-made AFOs — selected and sized carefully for comfort and safety.',
  heroImage: orthopedicSupportsHeroImg,
  heroAlt:
    'Lumbar support belt, pediatric full-body brace, hinged knee brace, wrist-thumb splint, and silicone finger caps displayed on stone pedestals',
  heroAspect: 'aspect-[4/3]',
  groups: SUPPORT_GROUPS,
  clinicalBanner: {
    title: 'When ready-made is not enough:',
    copy: 'Structural spinal conditions (scoliosis, vertebral fractures, post-operative stabilisation), moderate-to-severe spasticity, or diabetic foot deformities require individually moulded custom orthotics (LSO / TLSO / AFO) or diabetic offloading care.',
    links: [
      { label: 'custom orthotics', href: '/services/orthotics' },
      { label: 'diabetic foot care', href: '/services/foot-care' },
    ],
  },
  benefits: [
    {
      title: 'Measured Sizing',
      copy: 'Braces, collars, and belts are matched to accurate limb or trunk measurements — avoiding overly tight or loose fits.',
    },
    {
      title: 'Honest Clinical Scope',
      copy: 'We explain clearly where ready-made supports help and when a custom-moulded orthosis is clinically needed instead.',
    },
    {
      title: 'Safe Height Setup',
      copy: 'Crutches, walkers, and rollators are adjusted to proper height and elbow angle rather than handed over unadjusted.',
    },
  ],
  faqs: [
    {
      q: 'Is an elastic knee cap enough for a ligament tear?',
      a: 'No. Compressive sleeves offer warmth, mild swelling control, and proprioceptive feedback only — they do not mechanically stabilise a torn ligament. Ligament injuries need medical assessment and often a hinged or functional brace.',
    },
    {
      q: 'When should I choose a custom AFO instead of a ready-made AFO?',
      a: 'Prefabricated AFOs suit mild, flexible foot drop without fixed deformity or significant spasticity. If there is spasticity, asymmetry, or deformity, a custom-moulded AFO provides safer total-contact control.',
    },
    {
      q: 'How should axillary crutches be fitted safely?',
      a: 'The top pad should sit 2–3 finger-widths below the armpit, with handgrips aligned to the wrist crease and elbows bent 15°–30°, supporting body weight through your hands rather than the armpits.',
    },
  ],
  products: [
    // 1. Knee Supports & Braces
    {
      code: 'OS-01',
      group: 'Knee Supports & Braces',
      name: 'Elastic Knee Cap & Knee Support Sleeve',
      image: kneeSleeveImg,
      shortDesc:
        'Compressive sleeve providing warmth, mild swelling control, and proprioceptive feedback for everyday aching and early osteoarthritis.',
      bestFor: 'Mild knee aching, early OA & general activity support',
      features: ['Mild Compression', 'Proprioceptive Aid', 'Breathable Knit'],
      clinicalNote:
        'Enhances joint-position awareness and warmth during activity, but does not mechanically stabilise a torn ligament. Avoid wearing continuously outside active use to prevent over-reliance.',
    },
    {
      code: 'OS-02',
      group: 'Knee Supports & Braces',
      name: 'Hinged & Functional Knee Brace',
      image: hingedKneeImg,
      shortDesc:
        'Bilateral side-hinged brace controlling sideways motion while permitting guided flexion and extension during ligament recovery.',
      bestFor: 'Ligament sprains (ACL/MCL/LCL), instability & return to activity',
      features: ['Bilateral Hinges', 'ROM Control Option', 'Secure Straps'],
      clinicalNote:
        'Medial and lateral uprights help restrict unwanted side-to-side joint translation. Some functional models include adjustable flexion/extension stop pins as guided by your doctor.',
    },
    {
      code: 'OS-03',
      group: 'Knee Supports & Braces',
      name: 'Knee Immobiliser (Knee Immobilizer)',
      image: kneeImmobiliserImg,
      shortDesc:
        'Full-length rigid splint holding the knee straight in near-extension after acute injury or surgery when joint bending must be restricted.',
      bestFor: 'Acute injury, post-operative protection & prescribed rest',
      features: ['Rigid Stay Panels', 'Prevents Bending', 'Adjustable Fit'],
      clinicalNote:
        'Meant for a defined short-term period (days to weeks as advised by your orthopaedic specialist), not indefinite daily wear, to prevent joint stiffness and muscle deconditioning.',
    },
    {
      code: 'OS-04',
      group: 'Knee Supports & Braces',
      name: 'Osteoarthritis (Offloader) Knee Brace',
      image: oaKneeBraceImg,
      shortDesc:
        'Three-point leverage brace designed to shift load away from the painful medial or lateral compartment in unicompartmental knee arthritis.',
      bestFor: 'Medial or lateral unicompartmental knee osteoarthritis',
      features: ['3-Point Offloading', 'Reduces Joint Load', 'Custom Fit Option'],
      clinicalNote:
        'Ready-made unloader braces can suit milder cases; established single-compartment osteoarthritis with bow-leg or knock-knee alignment generally requires individual assessment and fitting.',
    },

    // 2. Back, Spine & Neck Supports
    {
      code: 'OS-05',
      group: 'Back, Spine & Neck Supports',
      name: 'Lumbar Support Belt / Back Support',
      image: lumbarBeltImg,
      shortDesc:
        'Elastic compressive belt providing lower-back support and a gentle kinesthetic reminder to avoid painful bending or twisting postures.',
      bestFor: 'Acute lower-back strain & short-term recovery support',
      features: ['Even Compression', 'Posture Reminder', 'Easy Hook Closure'],
      clinicalNote:
        'Best worn for defined periods during aggravating activity alongside guided strengthening exercises, rather than constantly throughout the day.',
    },
    {
      code: 'OS-06',
      group: 'Back, Spine & Neck Supports',
      name: 'Sacro-Lumbar Belt',
      image: sacroLumbarBeltImg,
      shortDesc:
        'Extended lower-back support covering both lumbar and sacral regions to help stabilise the lower back and pelvic junction.',
      bestFor: 'Sacroiliac joint discomfort, post-partum & post-op support',
      features: ['Extended Sacral Fit', 'Pelvic Stability', 'Adjustable Tension'],
      clinicalNote:
        'Spans lower than a standard lumbar belt to support the lumbosacral transition and sacroiliac area. Confirm wear schedule with your physician or physiotherapist.',
    },
    {
      code: 'OS-07',
      group: 'Back, Spine & Neck Supports',
      name: 'Soft Cervical Collar',
      image: softCollarImg,
      shortDesc:
        'Contoured foam collar offering mild warmth, comfort, and a gentle reminder to limit casual neck movements during acute soreness.',
      bestFor: 'Short-term comfort in soft-tissue neck strain & soreness',
      features: ['Soft Foam Padding', 'Mild Support', 'Breathable Cover'],
      clinicalNote:
        'Soft collars restrict neck motion only minimally and do not immobilise the cervical spine. For acute uncomplicated whiplash, early gentle movement is generally preferred over prolonged collar wear.',
    },
    {
      code: 'OS-08',
      group: 'Back, Spine & Neck Supports',
      name: 'Rigid & Philadelphia Cervical Collar',
      image: rigidCollarImg,
      shortDesc:
        'Semi-rigid to rigid contoured collar engineered for substantial restriction of neck flexion, extension, and rotation when advised.',
      bestFor: 'Post-trauma, stable cervical fractures & post-op care (as prescribed)',
      features: ['Firm Immobilisation', 'Chin & Occiput Fit', 'Easy Ventilation'],
      clinicalNote:
        'Correct sizing at the chin and back of the skull (occiput) is critical for comfort, skin protection, and airway safety. Reserve rigid collars strictly for clinically prescribed indications.',
    },

    // 3. Shoulder, Elbow, Wrist & Hand Supports
    {
      code: 'OS-09',
      group: 'Shoulder, Elbow, Wrist & Hand Supports',
      name: 'Elbow Support & Tennis Elbow Strap',
      image: elbowSupportImg,
      shortDesc:
        'Compressive sleeves for mild elbow aching and targeted forearm counterforce straps that reduce tendon pull in epicondylitis.',
      bestFor: 'Tennis elbow (lateral), golfer’s elbow & mild overuse ache',
      features: ['Counterforce Pad', 'Targeted Relief', 'Lightweight Strap'],
      clinicalNote:
        'A counterforce strap sits just below the elbow crease to redistribute tendon tension during gripping or lifting; adjust snugly without causing forearm tingling or numbness.',
    },
    {
      code: 'OS-10',
      group: 'Shoulder, Elbow, Wrist & Hand Supports',
      name: 'Wrist Splint & Wrist Support',
      image: wristSplintImg,
      shortDesc:
        'Supportive splint holding the wrist in a neutral position to ease nerve compression, tendon irritation, and mild wrist sprains.',
      bestFor: 'Carpal tunnel syndrome, wrist sprains & repetitive strain',
      features: ['Neutral Wrist Angle', 'Removable Stay', 'Night-Wear Ready'],
      clinicalNote:
        'Neutral-angle night splinting is widely used in conservative carpal tunnel management to prevent extreme wrist bending that compresses the median nerve during sleep.',
    },
    {
      code: 'OS-11',
      group: 'Shoulder, Elbow, Wrist & Hand Supports',
      name: 'Thumb Spica & Hand Splint',
      image: thumbSpicaImg,
      shortDesc:
        'Thumb-stabilising spica splints and resting hand splints designed to rest inflamed tendons, protect joints, and prevent stiffness.',
      bestFor: 'De Quervain’s tenosynovitis, thumb-base OA & hand resting support',
      features: ['Thumb Stabilisation', 'Joint Protection', 'Custom Option'],
      clinicalNote:
        'Restricts thumb CMC/MCP movement to reduce friction across the first dorsal compartment. Custom static or dynamic splinting is available under our Orthotics service.',
    },
    {
      code: 'OS-12',
      group: 'Shoulder, Elbow, Wrist & Hand Supports',
      name: 'Shoulder Immobiliser & Arm Sling',
      image: armSlingImg,
      shortDesc:
        'Supportive slings and sling-and-swathe immobilisers resting the arm against the torso to protect healing shoulder joints.',
      bestFor: 'Shoulder dislocation, clavicle/humerus injury & post-op rest',
      features: ['Reduces Arm Pull', 'Limits Rotation', 'Padded Shoulder Strap'],
      clinicalNote:
        'Supports arm weight to ease joint pain and prevents unwanted abduction or rotation after dislocation, rotator cuff repair, or fracture as advised by your doctor.',
    },

    // 4. Ankle & Foot Supports
    {
      code: 'OS-13',
      group: 'Ankle & Foot Supports',
      name: 'Elastic Ankle Support & Ankle Brace',
      image: ankleBraceImg,
      shortDesc:
        'Compressive sleeves for mild soreness alongside stirrup or lace-up ankle braces that resist excessive inward rolling.',
      bestFor: 'Ankle sprains, mild pain & return to walking or sport',
      features: ['Compression Sleeve', 'Inversion Control', 'Shoe-Friendly'],
      clinicalNote:
        'Compressive sleeves help mild swelling and joint feel, whereas lace-up or stirrup designs add mechanical side-to-side protection after sprains.',
    },
    {
      code: 'OS-14',
      group: 'Ankle & Foot Supports',
      name: 'Ready-Made AFO (Foot Drop)',
      image: readyAfoImg,
      shortDesc:
        'Prefabricated ankle-foot orthosis assisting toe clearance during walking in mild, flexible foot drop without fixed deformity.',
      bestFor: 'Mild flexible foot drop & short-term rehab support',
      features: ['Toe-Clearance Aid', 'Lightweight Plastic', 'Fits Roomy Shoes'],
      clinicalNote:
        'Off-the-shelf AFOs work only when limb shape is standard and ankle tone is low. Moderate-to-severe spasticity, fixed deformity, or asymmetry requires a custom-moulded AFO.',
    },
    {
      code: 'OS-15',
      group: 'Ankle & Foot Supports',
      name: 'Insoles & Arch Supports',
      image: archInsolesImg,
      shortDesc:
        'Ready-made cushioning and arch-support insoles easing general standing fatigue, mild flat feet, and everyday shoe discomfort.',
      bestFor: 'Tired feet, mild flat arches & everyday comfort',
      features: ['Shock Cushioning', 'Arch Support', 'Easy Shoe Fit'],
      clinicalNote:
        'Prefabricated insoles suit mild everyday comfort. Persistent heel pain, plantar fasciitis, or high-pressure foot deformities respond better to custom-moulded orthotic insoles.',
    },
    

  ],
}

export const PRODUCT_CATEGORIES = [
  ...SERVICES,
  ORTHOPEDIC_SUPPORTS,
]

export const ALL_SERVICES = PRODUCT_CATEGORIES

export const ALL_PRODUCTS = PRODUCT_CATEGORIES.flatMap((category) =>
  category.products.map((product) => ({
    ...product,
    serviceId: category.id,
    serviceTitle: category.shortTitle,
    servicePath: category.path,
  })),
)

export function getServiceByPath(pathname) {
  return ALL_SERVICES.find((s) => s.path === pathname) ?? null
}

export function getProductByPath(pathname) {
  return ALL_PRODUCTS.find(
    (product) => `/products/${product.code.toLowerCase()}` === pathname,
  ) ?? null
}
