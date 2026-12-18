export type PartnerLink = {
  label: string;
  href: string;
  variant?: 'primary' | 'outline';
};

export type Partner = {
  id: string;
  name: string;
  category: string;
  description: string;
  recommendation: string;
  image: string;
  imageAlt: string;
  href?: string;
  links?: PartnerLink[];
  actionNote?: string;
  clinicOnly?: boolean;
  affiliate?: boolean;
  qrImage?: string;
  qrAlt?: string;
  qrCaption?: string;
};

// Images and recommendation context: SOZO's existing Products and Partners page.
// Preserve referral identifiers in outbound URLs; do not replace them with homepages.
export const partners: Partner[] = [
  {
    id: 'anti-aging-bed', name: 'AntiAging Bed', category: 'Rest & recovery',
    description: 'Wellness-focused sleep systems, including a biohacking mattress and specialized bed cover, designed around comfort and relaxation.',
    recommendation: 'We recommend exploring AntiAging Bed because quality rest is a foundation of our whole-person approach to recovery and everyday well-being.',
    image: '/images/partners/anti-aging-bed.jpg', imageAlt: 'AntiAging Bed wellness bed experience',
    href: 'https://antiagingbed.com/sozowellness',
  },
  {
    id: 'ao-scan', name: 'AO Scan', category: 'Frequency & bioenergetic wellness',
    description: 'Solex’s AO Scan technology offers mobile frequency-based wellness tools—including Inner-Voice, Quick Scans and SEFI—alongside Solex lifestyle and wellness products.',
    recommendation: 'We recommend AO Scan for clients who want accessible, everyday frequency-focused wellness tools they can explore at home between visits at SOZO.',
    image: '/images/partners/ao-scan.jpg', imageAlt: 'Hand holding a smartphone displaying the AO Scan mobile wellness interface',
    href: 'https://shop.solexnation.com/Darcelle',
    qrImage: '/images/partners/ao-scan-qr-code.png',
    qrAlt: 'QR code for SOZO’s AO Scan affiliate store at shop.solexnation.com/Darcelle',
    qrCaption: 'Scan with your phone camera to explore AO Scan & Solex products.',
  },
  {
    id: 'asea', name: 'ASEA', category: 'Cellular wellness',
    description: 'Redox-focused supplements and topical products developed around cellular wellness, vitality and healthy aging.',
    recommendation: 'We include ASEA for people interested in cellular wellness as part of a broader, inside-out approach to feeling their best.',
    image: '/images/partners/asea-product-trio-kitchen.png', imageAlt: 'ASEA REDOX bottle, REDOXGold and RENU 28 products on a kitchen countertop',
    href: 'https://aseaglobal.com/Darcelle',
  },
  {
    id: 'braintap', name: 'BrainTap', category: 'Mind & relaxation',
    description: 'Guided audio and light-based technology designed to support relaxation, focus, mental clarity and restorative rest.',
    recommendation: 'We recommend BrainTap as an option for building intentional relaxation and mind-body wellness into your daily routine.',
    image: '/images/clinic/braintap-session.webp', imageAlt: 'A seated visitor relaxing with a BrainTap headset',
    href: 'https://braintap.com/?afmc=7my&utm_campaign=7my&utm_source=leaddyno&utm_medium=affiliate',
  },
  {
    id: 'olylife-p90-plus', name: 'OlyLife', category: 'PEMF & cellular wellness',
    description: 'OlyLife offers next-generation PEMF and cellular wellness devices—including the P90 Plus PEMF Therapy Machine, Tera P90, Shaken Massager and Vitality Wand—designed to support circulation, nerve health, balance, stability and whole-body wellness at home.',
    recommendation: 'We recommend OlyLife for clients looking to extend PEMF and cellular wellness support into their daily routine at home, shipped directly to your door through SOZO’s exclusive affiliate link.',
    image: '/images/partners/olylife-product-lineup.png', imageAlt: 'OlyLife wellness equipment lineup including the Shaken Massager, P90 Plus PEMF Therapy Machine, Tera P90 Plus with gels, Tera P90 and Vitality Wand',
    href: 'https://sozo.olylifeglobal.com/',
    qrImage: '/images/partners/olylife-qr-code.png',
    qrAlt: 'QR code for SOZO’s OlyLife affiliate store at sozo.olylifeglobal.com',
    qrCaption: 'Scan with your phone camera to explore OlyLife products.',
  },
  {
    id: 'doc-of-detox', name: 'DOC OF DETOX', category: 'Whole-person wellness',
    description: 'Wellness education, self-care resources, nutritional products and personal development tools for a proactive approach to well-being.',
    recommendation: 'As a Certified DODPowerPack Clinic, we value Doc of Detox’s emphasis on education, self-care and taking an active role in your wellness.',
    image: '/images/partners/doc-of-detox.jpg', imageAlt: 'Doc of Detox Ultimate Energy Kit',
    href: 'https://DOD.Live/DarcelleBurandt',
  },
  {
    id: 'frequense', name: 'FREQUENSE', category: 'Everyday nutrition',
    description: 'Nutritional formulations that combine premium ingredients with frequency-focused concepts, including minerals, collagen, mushrooms and nootropics.',
    recommendation: 'We include Frequense for its range of options aimed at everyday nourishment, hydration and vitality within a personalized wellness routine.',
    image: '/images/partners/frequense.jpg', imageAlt: 'Frequense Rise nutritional product',
    href: 'https://frequense.com/SozoWellness',
  },
  {
    id: 'h-wave', name: 'H-WAVE', category: 'Recovery & mobility',
    description: 'Electrical stimulation technology designed to support pain management, recovery and physical function without medication.',
    recommendation: 'We recommend discussing H-Wave with our team if you are exploring non-invasive support for comfort and mobility. Purchase directly through SOZO.',
    image: '/images/clinic/h-wave-session.webp', imageAlt: 'A reclining visitor during an H-Wave session, with the device beside the chair',
    clinicOnly: true,
  },
  {
    id: 'lifewave', name: 'LifeWave', category: 'Phototherapy patches',
    description: 'Wearable, non-transdermal phototherapy wellness patches—including the X39 sleeve—designed to support everyday vitality, recovery and whole-body wellness without drugs or stimulants.',
    recommendation: 'We include LifeWave for clients interested in simple, wearable light-based wellness tools they can use daily at home, with options to start as a Preferred Customer Plus (PC+) or enroll as a Brand Partner.',
    image: '/images/partners/lifewave-x39.png', imageAlt: 'LifeWave X39 30-patch sleeve packaging and two wearable patches',
    links: [
      {
        label: 'Enroll PC+ (1 Sleeve X39 Monthly)',
        href: 'https://lifewave.com/SozoWellnessCenter/store/cart?prePopulatedCartID=234450',
        variant: 'primary',
      },
      {
        label: 'Enroll as a Brand Partner',
        href: 'https://lifewave.com/SozoWellnessCenter/enrollment/packs',
        variant: 'outline',
      },
    ],
    actionNote: 'The Preferred Customer Plus (PC+) link opens a pre-populated cart with one sleeve of X39 on a monthly subscription—when prompted during checkout, please create a new account.',
  },
  {
    id: 'microdaily', name: 'MICRO-DAILY / ENGAGE', category: 'Foundational nutrition',
    description: 'Micronutrient formulations focused on nutritional support, cellular health and overall wellness.',
    recommendation: 'We recommend exploring MicroDaily because foundational nutrition complements our focus on whole-body wellness and long-term vitality.',
    image: '/images/partners/microdaily.jpg', imageAlt: 'MicroDaily nutritional products from Engage Global',
    href: 'https://microdaily.com/DarcelleBurandt5356',
  },
  {
    id: 'purium', name: 'PURIUM', category: 'Plant-based nutrition',
    description: 'Plant-based superfoods, supplements and lifestyle programs centered on whole-food nutrition and healthy habits.',
    recommendation: 'We recommend Purium for people looking to bring nutrient-dense, plant-based options into a proactive approach to everyday well-being.',
    image: '/images/partners/purium.jpg', imageAlt: 'Purium plant-based nutrition bundle',
    href: 'https://ishoppurium.com/SOZO',
  },
  {
    id: 'zinzino', name: 'SANKI – ZINZINO', category: 'Personalized nutrition',
    description: 'Personalized nutrition, omega-based products and testing programs focused on essential fatty acid balance and individual nutritional needs.',
    recommendation: 'We recommend exploring Zinzino for its emphasis on understanding your nutritional needs and making informed, personalized wellness choices.',
    image: '/images/partners/zinzino.jpg', imageAlt: 'Zinzino nutritional products',
    href: 'https://www.zinzino.com/2021610657/us/en-us',
  },
  {
    id: 'thermography-for-life', name: 'Thermography For Life', category: 'Thermal imaging',
    description: 'Non-invasive digital infrared thermal imaging services that record patterns in skin-surface temperature. Visit Thermography For Life to learn about appointments and available locations.',
    recommendation: 'We include Thermography For Life as a resource to discuss with your healthcare professional. Thermography does not replace mammograms or other recommended screening and cannot diagnose cancer.',
    // Thermal image source: https://irp.cdn-website.com/9fba460c/dms3rep/multi/opt/Full+Body-1920w.JPG
    image: '/images/partners/thermography-full-body.jpg', imageAlt: 'Full-body infrared thermal image showing surface-temperature patterns, with close-up views of several areas',
    href: 'https://www.thermographyforlife.org/',
    affiliate: false,
  },
  {
    id: 'theon-global', name: 'Theon Global', category: 'Targeted nutrition',
    description: 'Nutritional products including fulvic and humic minerals, turmeric, superfood blends and black seed oil.',
    recommendation: 'We include Theon Global for its nature-inspired formulations and focus on whole-body wellness, giving you more options to discuss around your goals.',
    image: '/images/partners/theon-global.jpg', imageAlt: 'Theon Global fulvic mineral product',
    href: 'https://theonglobal.com/?ref=sozo',
  },
];
