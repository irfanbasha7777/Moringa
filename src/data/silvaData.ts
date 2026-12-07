export interface TrustStandard {
  icon: string;
  label: string;
}

export interface RitualStep {
  step: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface StudioReel {
  id: string;
  title: string;
  duration: string;
  image: string;
  alt: string;
  subtitle: string;
  temp: string;
  ratio: string;
  notes: string[];
}

export interface CustomerReview {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
  batchCode: string;
  ritualCadence: string;
  extendedNote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface PolicyDoc {
  id: 'privacy' | 'terms' | 'shipping' | 'lab';
  title: string;
  subtitle: string;
  sections: { heading: string; body: string }[];
}

export const IMAGES = {
  heroBanner:
    'https://lh3.googleusercontent.com/aida/ALJJyrBbl1suCngcfCaUIAcuZyWr2ZEJkvpCI7oOS6Z4TLj-XBsl433kWGYIs_6x8p8QpwVwFXZvP-GBpsQvgRx89WEkTafnxBVs6Ejq9_zpr0dcWFanXRri2F3aXsgMG3Rcnmnlqdsf6Fy23waR67W2NgEl7451I-7FLg888AXfP1xfmYaCY8HEqvLt47lEp_vJ2pXBSq6tfPMQNR-7zxK2aElsVNDubS5NHZkkUIh4twHg7qUtuh9h8LWbJY31',
  productJarMain:
    'https://lh3.googleusercontent.com/aida/ALJJyrBG5JBii3IhiOrtHqXM1iwgjXUhOarXBkpxmD5_pVl8TJoLzgO_BRyRD0AtVb_AOaFNS-oyBrm5XIWYdtacMcQoKxLUdhv3ijiZJPsKK83vyJt5oYMxn1zYzt4alBshNgrhqmttc4J-dLpFGCJK4FR-6xYXUbCJqWGW4FWg4Y7rJ5A5r0DZWZPjsay6BCIGIYd9DwtYyRx69ea8s89Tj_eZCF6b9af021iUz8XFftG9CP7gaGsV6DuFDC0',
  storyWhiskWater:
    'https://lh3.googleusercontent.com/aida/ALJJyrB9HSLwOe-qDG7N9daiwOuvbtEn_dNmrJ27g2k7GZkKq_TtDsjAcktOS0G0AUMFce7fdt2fS5svk3DcEAQPBAGBglZbYZDe2l9iCHsLrSiKU5_-Zed2Pq6mZoieC9UnITXCycB7A3iAwjn2bnMfUNoHO2K-ysAx0WL6c08AC21UuwG6yjhw4e-IElJYhSLteV-bUF_BImKK3_fahePRvXn6BA9C3natxAegdMdQGNUrb5Lq9xs1b14nNthYAQ',
  ritualScoop:
    'https://lh3.googleusercontent.com/aida/ALJJyrDbc5l3EQwmINQhlYmMJEow9QpS1enuhazgMYSUmO_rRLWODTfCeP5p-bk7WmbYk0y9lNVtlwsrvJEHlRkSmG0azw1GKDKzBBfVwQaoKO_cPB7coQaeLW8r7T68LgZQ7l0SG8Azb4cOz1_zqQIe74QYIvUeLM_TiMCo3z_aP-iyHjAXBWRCDPtKwvv1_Q5AC-52p8gCpvAARfn5Is6bVTRXY6Zp0Sue_BWx5AX-U_5LuyvVa50R0sDQcmo',
  ritualWhisk:
    'https://lh3.googleusercontent.com/aida/ALJJyrCFNo4nrHFrR8NxvmaQGEEKbPXGl4t9RpVwMmgdgRNwUp2rJ9eIKHcOf1cD2jw9eBWLDYfzYghtyhxS2dOPQBOaN9TmOmiqUiqJ1Lo0p2JKI-rzdO5d6rQdzhKLlRMVPFTwjcOyVh66Aymivl9hqzkgNL5Jlx7HixT5JuourtEHzVRRh_Mm2Ju5e55mIRL7yGu8ObOxLWKJv7w6CqP-KjF0W2_iok3pgo-hIya4ooR6eAjxOwUdOsjoFhw',
  ritualRestore:
    'https://lh3.googleusercontent.com/aida/ALJJyrBLLq3pA8A5u-dkxG0lN71mhTGySLXoUK2y6JN4P1ebqsm0lxQaI9jr2cHaALCAsbNFzHTxyogWwP220eEvDAIHLiO_tpNRIemGc6cAHgEhYdi3TSbp1YtROJQ-_uhh8oi7yM_c1-lcxf3JNQBw1j-lFfi3hyAuU2PWvKnP79vjd2VrlcLocKu_u4iza-5uTzylY2Bt1qDoIrllBZxuL8hsZNp0Fu9kjH7_C98yyN6s-FimyhYj5z5yG7rcaA',
  reelMorningPour:
    'https://lh3.googleusercontent.com/aida/ALJJyrALo2AmKfoDRr_ZjTDz3vhalhuYTjWEFP8WH40tuxVVU0hk5WuDdke5sh7PvcKpyUWdgLm0glgHjwj7MDJYU-EUkGpDGnDz3HJIMQ2KShELavADhXya95L6xy6PeoPpmgxhT8oVv-H8mW6Ws9ND_uGqQLLm-746hMEbMd5hHirJrnP86AzDQ9APeXzPxMvTlFbLrhMlKKHZ9ZwQVHEaTV8yvbYRwLSEaXOOlBc6Dg0kgygVeInwpZLzsbw9bJgVow',
  reelFrothClose:
    'https://lh3.googleusercontent.com/aida/ALJJyrBqGpioL4IZP26HchOkDUj3-PVE0b9ksEik5jkMQaZpUEXD7HUYLT1Q9Pg-PgGXds6T7tN30es7l2yyw2Z1DaAwbq7VLClWD2SNsZ9ZKnDC8C9ZKF_B3mMLZKD1x6I3ISQg_3h1nGXmbcfXOlfiGoHl97lpWXnwc6QfvgEo1zy8Jt8PKXvys9RRMDYZrTEKKrNJewyskvlJWhlRUV7klhsKUrxrC70P9PyY9K827b8IIVrAAFWhHNoBVtPWYh4',
  reelIcedTonic:
    'https://lh3.googleusercontent.com/aida/ALJJyrAaA5gWHe1vdoalRYn7F1_P5xQ4110Y0mHDCCbVR5GPZYgddrCiAzyQ4KKGyAc2m7oEo4hkJwuB1BjwM58FIRnVDs5g-QmujCoaRdHhN_ERrQwfcaF0IC99nue4kWQqiGkdRABzjqLj2cIveeBDmSymGMac4KDjEkXPHN_1OXSe9UPOHasYGpRtGtzpR003BTh0kaJtEXxYs9F7jk1Gs6A3JReo_T-eyOMcy85itSZ8tEi5uJnplBQzbf_b5Ds',
  reelStudioUnbox:
    'https://lh3.googleusercontent.com/aida/ALJJyrD3ug9DeMMP8N4ldftz3xqltTw-Qvlp7PSGR9B-a6RiVwYZhDsgMVB971H5ZY5bkfmMykySZCjKutrLl9VQpNVWiSl7pvnenjWAyp45XtxWmR57Ye1ZToAaHIu4efnUykiaTSAVgeGGmHpogZtcAVnKPQyC12QTi9HanVNv9SdvX_MaJPkeNJurJgDxBrqzqsQ8bwZ8hJGeyQ8voqvL_6yFYJ9w3d7O5a9oJFhrK8Dff5gfClSiju3aX4HGZYq_oQ',
  avatarElena:
    'https://lh3.googleusercontent.com/aida/ALJJyrAj0sISvoykgxH0I6HUHZL1T8Jq4gzmjA3i_uDu4TMPVJHNVVgp22JtDDNpti3ZFoBmMAYBy6AlVnyYNMJDxXZGZ43tVqDVJhq64kvCHwMFE3_wOkI8Kix7X_qEDpK19cPgdETh-Y0-NrWS7ZjNICXpEsZD8dWuNxjuQZkQqsUjoHQ5y-sbJ4aqzcSAgCzkykgcvSM0LD4vQTszjiUU4MrfhIcrHqjl1eHdd4TgBEgHMX5KPjq5vw',
  avatarJulian:
    'https://lh3.googleusercontent.com/aida/ALJJyrDxNDdTRIhLg_Mi5YsarDU8VwL4JGpgNlAZ-3gYHXy6mt8G4h7FWePmQPREWYajv_H9m-7rx0jtqYV--__KqrrosCu622nAG-h5aEOYY-iG6nGOdfSw7Vla1rAOBiI5XUSoTwtvMS_QE3xqxZUvcyjCD_qSwNtjAlzgMl_ECO0hdLqj9uclYZojM8HY3t1I8r7v8tzF8o4b8VcUNkZNAGwqC0KyZqIA0CktT3TsW4XfzNRP5fxkReQ',
  avatarCamille:
    'https://lh3.googleusercontent.com/aida/ALJJyrDqp45RYjOR8xDztgMjX3auh1aUm059YEY2tbJDE0uEyYFDxLEZ1nVkLVm_wAjS7RJ32bARwA2Tov5QoytY54i1Yz6TrYNl8bJHuok5wgUCeGYUWmOvIvnVV9y547TivrNbzzsvBlvsqLVbm3Ll7HLDqWb44Ffeseknjscp_5MyDKDdDKErZ5e4c6lGY8l7cLUNpSlnhpfQiDPfbEoQPMNryljRNpnI3SBxC5YLOV5lL4qum2NW0aIZJQ',
  avatarMarcus:
    'https://lh3.googleusercontent.com/aida/ALJJyrC5h_iEjHB5qqUWk-2bxVLBw98TMWbQmxVGdw8_z246OmcOnd524f62XuLw8sr4hBmeNET-8hHZXoeS7gBTWjuVITBr7LWaIybVBaTL4BOpvFEnMh8Bm3ghS2tMW50jTJekDtXG0Lq7CQpbX14niXVyH-84gZwQGOEEdLuRNiBA3V5t5mD6LIwQQG8Y2c2bbVT60MI1Xscc2miDlatH49wUT6VG4iiNpkPRtN657MV2lgm4pw2Qyyob',
};

export const TRUST_STANDARDS: TrustStandard[] = [
  { icon: 'assignment_return', label: '30-day returns' },
  { icon: 'local_shipping', label: 'Free delivery' },
  { icon: 'eco', label: '100% Organic' },
  { icon: 'verified', label: 'QC before dispatch' },
  { icon: 'public', label: '50k+ Rituals' },
  { icon: 'star', label: '4.9 (1,073 Reviews)' },
];

export const PRODUCT_HIGHLIGHTS: string[] = [
  '50 daily servings per UV-protective frosted glass jar',
  'Third-party assayed for polyphenols, chlorophyll & purity',
  'Save 15% with Monthly Ritual delivery on the product page',
];

export const RITUAL_STEPS: RitualStep[] = [
  {
    step: '01. Scoop',
    title: '01. Scoop',
    description:
      'Measure one level wooden spoon of shade-dried moringa into a warm ceramic bowl.',
    image: IMAGES.ritualScoop,
    alt: 'Wooden spoon scooping vibrant green moringa powder',
  },
  {
    step: '02. Whisk',
    title: '02. Whisk',
    description:
      'Add warm water or steamed oat milk and whisk briskly until a fine jade micro-foam forms.',
    image: IMAGES.ritualWhisk,
    alt: 'Bamboo whisk frothing green moringa tea in a ceramic bowl',
  },
  {
    step: '03. Restore',
    title: '03. Restore',
    description:
      'Sip slowly each morning for steady cellular nourishment and quiet focus throughout the day.',
    image: IMAGES.ritualRestore,
    alt: 'Hands resting beside a warm ceramic cup of moringa elixir in morning light',
  },
];

export const STUDIO_REELS: StudioReel[] = [
  {
    id: 'morning-pour',
    title: 'Morning Pour',
    duration: '0:15',
    image: IMAGES.reelMorningPour,
    alt: 'Morning warm water pour over moringa',
    subtitle: 'Traditional Warm Whisk · 72°C Spring Water',
    temp: '72°C / 162°F',
    ratio: '2g Moringa · 180ml Water',
    notes: [
      'Sift 1 level teaspoon (2g) of SILVA powder into a pre-warmed ceramic chawan.',
      'Pour 60ml of 72°C filtered water gently along the inner rim.',
      'Whisk briskly in a W-motion for 15 seconds until velvety jade foam rises, then top with 120ml warm water.',
    ],
  },
  {
    id: 'micro-foam',
    title: 'Micro-Foam',
    duration: '0:22',
    image: IMAGES.reelFrothClose,
    alt: 'Bamboo whisk frothing green moringa',
    subtitle: 'Ceremonial Bamboo Whisk Technique',
    temp: '68°C / 155°F',
    ratio: '2g Moringa · 60ml Base',
    notes: [
      'Soak your bamboo chasen tines in warm water for 10 seconds prior to whisking.',
      'Use light wrist motion rather than pressing against the ceramic floor.',
      'Cold-milled 800-mesh leaves suspend evenly without sediment or grittiness.',
    ],
  },
  {
    id: 'iced-oat-tonic',
    title: 'Iced Oat Tonic',
    duration: '0:18',
    image: IMAGES.reelIcedTonic,
    alt: 'Iced moringa oat milk tonic',
    subtitle: 'Afternoon Caffeine-Free Tonic',
    temp: 'Chilled over Clear Ice',
    ratio: '2g Moringa · 200ml Oat Milk',
    notes: [
      'Whisk 2g SILVA moringa with 45ml warm water until smooth and concentrated.',
      'Fill a tall glass with large-format clear ice and pour 200ml barista oat milk.',
      'Float the emerald concentrate slowly over the top with a pinch of flaky sea salt.',
    ],
  },
  {
    id: 'jar-unboxing',
    title: 'Jar Unboxing',
    duration: '0:12',
    image: IMAGES.reelStudioUnbox,
    alt: 'Unboxing dark green frosted glass jar',
    subtitle: 'UV-Protective Apothecary Vessel · 100g',
    temp: 'Store Cool & Dark',
    ratio: '100g Net · 50 Rituals',
    notes: [
      'Heavyweight dark-green frosted glass shields chlorophyll and delicate polyphenols from UV degradation.',
      'Precision-sealed matte lid locks out ambient humidity between morning rituals.',
      'Infinitely recyclable vessel designed to live permanently on your kitchen counter.',
    ],
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'elena',
    name: 'Elena M.',
    role: 'Architect · NYC',
    quote:
      '"The cleanest, brightest green powder I have ever whisked. Replaced my second espresso without any afternoon crash."',
    avatar: IMAGES.avatarElena,
    rating: 5,
    batchCode: 'OAX-26-04A',
    ritualCadence: 'Monthly Ritual Subscriber · 7 Months',
    extendedNote:
      'I keep the frosted jar beside my kettle in the studio. Unlike culinary moringa powders that taste dusty or bitter, SILVA finishes clean and slightly sweet like shade-grown tea.',
  },
  {
    id: 'julian',
    name: 'Julian R.',
    role: 'Creative Director · LA',
    quote:
      '"Velvety texture that dissolves effortlessly in warm oat milk. The heavy frosted glass jar feels like an heirloom on my counter."',
    avatar: IMAGES.avatarJulian,
    rating: 5,
    batchCode: 'OAX-26-04A',
    ritualCadence: 'Verified Purchase · 100g UV Jar',
    extendedNote:
      'Cold-milling genuinely changes mouthfeel. Even over ice with oat milk, there is zero chalky residue at the bottom of the glass.',
  },
  {
    id: 'camille',
    name: 'Camille T.',
    role: 'Founder · Studio T',
    quote:
      '"Delicately grassy with zero bitterness. Knowing it is single-origin and lab tested gives me total peace of mind every morning."',
    avatar: IMAGES.avatarCamille,
    rating: 5,
    batchCode: 'OAX-26-03B',
    ritualCadence: 'Monthly Ritual Subscriber · 11 Months',
    extendedNote:
      'Seeing the per-batch heavy metal and chlorophyll assay certificates sold me immediately. My afternoons feel markedly calmer without late-day caffeine.',
  },
  {
    id: 'marcus',
    name: 'Marcus V.',
    role: 'Culinary Director',
    quote:
      '"Vibrant emerald color and unmistakable fresh-leaf aroma. Cold-milling makes all the difference in how smoothly it whisks."',
    avatar: IMAGES.avatarMarcus,
    rating: 5,
    batchCode: 'OAX-26-04A',
    ritualCadence: 'Verified Purchase · 100g UV Jar',
    extendedNote:
      'You can judge botanical harvest quality by aroma and pigment alone. Opening the lid gives off bright, crushed herb notes with none of the hay smell common in heat-dried powders.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What does ceremonial-grade moringa taste like?',
    answer:
      'Smooth, earthy, and delicately sweet—comparable to ceremonial matcha without bitterness or astringency.',
    image: IMAGES.storyWhiskWater,
    imageAlt: 'Vibrant green ceremonial moringa whisked into clear water in a ceramic bowl',
    imageCaption: 'Smooth & Delicately Sweet · Zero Bitterness',
  },
  {
    question: 'Where is SILVA moringa harvested and milled?',
    answer:
      'Our leaves are grown on a single family-stewarded organic estate in Oaxaca, shade-dried within hours of picking, and cold-milled in small batches.',
    image: IMAGES.heroBanner,
    imageAlt: 'Single-origin Oaxaca moringa harvest leaves beside frosted glass vessel',
    imageCaption: 'Sierra Norte, Oaxaca · 1,450m Elevation',
  },
  {
    question: 'How much should I take daily, and when?',
    answer:
      'One level teaspoon (2g) whisked into warm water, oat milk, or a morning tonic. Because moringa is naturally caffeine-free, it can also be enjoyed in the afternoon.',
    image: IMAGES.ritualScoop,
    imageAlt: 'Wooden spoon measuring one level 2g serving of moringa powder',
    imageCaption: 'One Level Spoon (2g) · Caffeine-Free Vitality',
  },
  {
    question: 'Why do you package in dark-green frosted glass?',
    answer:
      'Chlorophyll and antioxidants degrade under UV light. Our recyclable apothecary glass shields potency while keeping plastic away from your daily ritual.',
    image: IMAGES.productJarMain,
    imageAlt: 'SILVA 100g UV-protective dark-green frosted glass apothecary jar',
    imageCaption: 'UV-Protective Glass · 100g Recyclable Vessel',
  },
];

export const PRODUCT_GALLERY: GalleryImage[] = [
  {
    id: 'jar',
    src: IMAGES.productJarMain,
    alt: 'SILVA Ceremonial Organic Moringa Powder in dark-green frosted glass apothecary jar',
    caption: '100g UV-Protective Frosted Glass Jar',
  },
  {
    id: 'whisk-water',
    src: IMAGES.storyWhiskWater,
    alt: 'Vibrant green ceremonial moringa powder whisked into clear water in a ceramic bowl',
    caption: 'Shade-Dried · Cold-Milled 800-Mesh Micro-Powder',
  },
  {
    id: 'scoop',
    src: IMAGES.ritualScoop,
    alt: 'Wooden spoon scooping vibrant green moringa powder',
    caption: 'One Level Spoon (2g) · 50 Servings Per Jar',
  },
  {
    id: 'whisk',
    src: IMAGES.ritualWhisk,
    alt: 'Bamboo whisk frothing green moringa tea in a ceramic bowl',
    caption: 'Whisks Into Fine Jade Micro-Foam',
  },
];

export const LAB_ASSAY_METRICS = [
  { label: 'Batch Origin', value: 'Sierra Norte, Oaxaca (1,450m)' },
  { label: 'Harvest Window', value: 'Autumn Dawn Pick · Lot OAX-26-04A' },
  { label: 'Drying Method', value: 'Shaded Cedar Racks (< 4 hrs post-harvest)' },
  { label: 'Particle Fineness', value: '800-Mesh Cold Stone Mill' },
  { label: 'Chlorophyll Content', value: '18.4 mg / 2g serving' },
  { label: 'Total Polyphenols', value: '64.2 mg GAE / 2g serving' },
  { label: 'Heavy Metals & Pesticides', value: 'ND (Non-Detectable · ISO 17025)' },
];

export const POLICY_DOCS: Record<PolicyDoc['id'], PolicyDoc> = {
  lab: {
    id: 'lab',
    title: 'Third-Party Lab Certificates (COA)',
    subtitle: 'Batch OAX-26-04A · ISO/IEC 17025 Accredited Assay',
    sections: [
      {
        heading: 'Botanical Potency & Identity',
        body: 'HPTLC botanical fingerprinting confirms 100% pure Moringa oleifera leaf lamina with zero stems, fillers, or carriers. Chlorophyll a+b assayed at 18.4 mg per 2g serving.',
      },
      {
        heading: 'Purity & Contaminant Screening',
        body: 'Every harvest lot undergoes ICP-MS heavy metal screening (Lead, Arsenic, Cadmium, Mercury < 0.05 ppm) and 400+ panel organic pesticide screening with zero detectable residues.',
      },
      {
        heading: 'Microbiological Standards',
        body: 'Verified compliant with USP <2021>/<2022> botanical safety thresholds prior to dispatch.',
      },
    ],
  },
  shipping: {
    id: 'shipping',
    title: 'Shipping & Dispatch Policy',
    subtitle: 'Complimentary Climate-Controlled Fulfillment',
    sections: [
      {
        heading: 'Complimentary Delivery',
        body: 'All SILVA orders ship complimentary across the continental US and Canada with carbon-neutral courier service. Orders placed before 2:00 PM EST dispatch the same business day.',
      },
      {
        heading: 'Transit Protection',
        body: 'Each frosted glass jar is nestled in molded biodegradable pulp cushioning to protect vessel integrity in transit.',
      },
    ],
  },
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    subtitle: 'SILVA Botanicals LLC · Effective 2026',
    sections: [
      {
        heading: 'Data Stewardship',
        body: 'We collect only the contact and delivery information needed to fulfill your ritual deliveries and send requested harvest dispatches. We never sell or broker customer data.',
      },
      {
        heading: 'Subscription Control',
        body: 'Monthly Ritual members may pause, reschedule, or cancel directly from their dispatch confirmation link at any time with zero friction.',
      },
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms of Service & 30-Day Guarantee',
    subtitle: '30-Day Unconditional Ritual Guarantee',
    sections: [
      {
        heading: '30-Day Returns',
        body: 'Experience SILVA for 30 mornings. If our ceremonial moringa does not elevate your daily routine, request a full refund with complimentary return postage.',
      },
      {
        heading: 'Botanical Advisory',
        body: 'SILVA Moringa is a whole-leaf food supplement. Consult your clinician before adding concentrated botanicals if pregnant, nursing, or taking prescription medications.',
      },
    ],
  },
};
