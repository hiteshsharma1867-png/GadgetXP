import { CategoryId, Product } from '../types/store';

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCmtore11gM-WeWUXDJhzfCkMfhuYluWG4fja_6d5qSfs4m8NOvgwNL_E3KbR62lc4d4ETWvVsL1fiUJr4G71lifTfE6j7EPfjUcnKAwn8eGk4cqWicyTlktup7op0rmC8IwUMSROtLe3zFsyxUDAxvWZ2zb-db3KFO8X8EBUeBTMNnviQ1xqarlMUNO5BTUh1d061p4Wm28lXvE4pplW2LlNhx-TVdOKgrD0NJlrxEWvotHq2fn567XR7aiA';

export const IMAGES = {
  s26: 'https://lh3.googleusercontent.com/aida/ALJJyrDSY-CBWVSDH27KZsz6ClMtQvEdtAHKAfhpmSsnelecMHWNfoRW-VWpy5KNCxdd6LDCnpxL1Mnmu5iTFgnNpMjsq2fCxkuNyf3JalNRqVdwcbOWgPhf8ucIjpLxVU7F2-mL3iNc6RTczmLl23T_aUlPT7_uOMGRSSCY5JMHAWY9VH4BfMalaNiEaSv0mGUD2qp6ew1Hb6owMTJEiY4mA0fz-EBnNaROfUqpT4UapnmAAfEcYA',
  e88: 'https://lh3.googleusercontent.com/aida/ALJJyrDxBKwLLRARx2zm8mTMRL5ZEH3Oz_5qzdOf4bjSOR_7MjeI9l30vo-UscUbTqY5Asd8pJyZ_DDccpR6d6pXDu-27qOS1XkpJ6ATJQ0qGA8_tiGJet9yRGg91wAQHsIgw4WUQL9JGy9_wwOj8zETez09HM5J_UVenhMSWwrA_S7JafKanF3Wy30BilPFEiLkChf7M1x6sViIA3tj9Gysoklz6UYdDMjblFojAFTZTQoxh9oL3w',
  gt3: 'https://lh3.googleusercontent.com/aida/ALJJyrDGOATTtFaGxPiwdXu2SOINlI9eJHUWVsCm5FW_1uFYcmRRH31BsYBLism8tmq3Kogv06zAyoYT-oq_OY0wy70sPh0pcdadP5K9qdmo9Pu1rKlTyYl8K5SMHY8_o7YP6rLMeONk9R8hla6UrzY-SQGd-q-QQTCdxFwJTkt1xtXwx18pnNpyi3inRkWCcejEmlwp56jiZQvw-e4nOEu8WaJWSn2HmGRzmYHdD0nO1ZfMhmKB',
  whale:
    'https://lh3.googleusercontent.com/aida/ALJJyrDzMDt4F0nOztnM-H4Cpg8WdebKgTDxZwSuR8AuaACKUKyb4JtR3cQzewQOmdRvwFZn3XvRDv6fhRwWl_BZJmXL_GugNJFS53fDx1Pok_Z3AAQ9KzZNeWlK_8rNxoCbx7cU5rUeqQA0ZrsMUz1ic5h7-BzCdPAxsxjq8eIGtgfOmIhW2YJ0S2yXTtk0MOHqccGS8RqfeeW9zSCl6MC6-e1heLxebPOIohmx74xiiaGEaiOAimZi',
  x9: 'https://lh3.googleusercontent.com/aida/ALJJyrCuCsGZgu6cBMk6zAawOU5pdaF66PyroKE2PsQdkoguwbw4VapsT2GyDhLu6BRIWi5XY71hvLG3WNH6DfcKA5fVjGj4zOzj5PwC3Y67IGbXnZcsDOzd2-jYgBTSNhbKqCDWFY0cPO5sJcZLTGCvHO-yGlpn4kGA5J_qZRlDGCgtaDnjPINVB3JE_lAHuCaag3AAeb2FSmbQdgbOWClNWRKpuT-yGdDFYsPXBnsRsWsqZiUK3Vw',
  studyLamp:
    'https://lh3.googleusercontent.com/aida/ALJJyrCIuKfmgD9hJVkdceTqXR99CV8S_yt13_50-YfUC-KSf9hl3plpLaF7ziQvAn1v-KfSjSZJ-lmRspUCjOMUjcv_5ZY5MLEAv-By3zT1fHT2a2FiKS4a0PD4yAeZnG84k7ZWC9KKn35wE49jEeSdq1MjN8qG-ne1HaUIdAMTxzfN-PLmIalzyU0iwhPIiZnCZAiq4dYU7ZLEK9xugin11xXqdYOMZ5fj6R8P8LtY1yLXCC-Em0EJN1YDLQ',
  starMaster:
    'https://lh3.googleusercontent.com/aida/ALJJyrBVrNteXq0ZrMFcO2kVb0W9XxZV9XF6BhRrKq88oyLUCTlZegBNNuGoJVFbCFlfa6meKDqdiqwLsYpIKNcXRp0L7O9TWB_MOSVYm1iKbxKCj4yvC1HVxV4QTR1YG82t5fIof1oUO8CJbhomV5eYmixOSET2Eq1aTeipqxrtzGfOLvrCFzTmBpn2FoFdN79Xh7rTTU0oobumZspq_PXTleRdrgKMdya6JhNnR4jLk5TOaZObFbOmAwtYg6dn',
  cubeLamp:
    'https://lh3.googleusercontent.com/aida/ALJJyrCiiQbljAkJlTDzOXVgG2vrrEDaQgzV3LIjz-q4HdglV4n_NaDZ-E9PLBmr9bW285lYowJ-UHnxzzQ8YqUizQ1Ft0ZGyID1_Z9rsl_xDaFHuw1nBi747SXNV_IvxoGRglCpQFUJE7hLqTF60DxoDTlqCmjylVqz-7zaq8n6j_402q1DDLqINKONU2LDfKPDj2Ehsbx2J5O876GA6RjyIppJdqeXCu97BU-4rZYDc5uSiH3HaHQZGytoOjZd7g',
  retroLamp:
    'https://lh3.googleusercontent.com/aida/ALJJyrDIepVeT7Iq0QYqujHqOt0mZ_4_7QkC4gyiL8bBT1u9Lw8ETLf6UZgURbvVC80UFdGAJ5Wu0jgOlM1Bpkfu9_yulKWzXn5vQS0Ke-OYUi3Fj0vUgTsp7hj0D0Msh9Kaolh0YLnOo3d8FlKPy6tZl6K-AmZcrAKhSoAhGfLf1gUREWLVu0jf23YkEbC9uEgizdvM9xRC1oDVRD48dITeGVnDi1V8hz2qOcmqfkDpyejbzvMFhELLEKXpTNh2',
  laserLight:
    'https://lh3.googleusercontent.com/aida/ALJJyrC9ZQciNsDd8HujYN6MBzKFn0G7KTufTfGsuqPt9PhVuK_AEs4Wm2UdiPA0QLOxGDdsf_Gr7MxE_3I4ZnapQryzps4cRRxY5pddQuFDNYtsBPhmH9lwiZ_v9rtD9qbsA7mglEM14EvVt0zkBpDIOPZZ5GXLm4RGTlWHWmR59RpIS6YPglUfCE-gSUFnO3XxsHWgaIb5sHPGjZgFMk2HoslrLX_KenoVGT3_VX8xrNSChSwmOlYiJCpA-PS5Qw',
  dinoLamp:
    'https://lh3.googleusercontent.com/aida/ALJJyrD1CrOI5O489FLkJAplX69KoDaw9yzwd6U9vfqDN5CVFpmLsftqcnB3u7H8joUmSUq7wi9ot2H_gohCyMuMPFkx_G-W6JtWKZw5-9nFWr_llFCr0p477HrVRh2_IYObm22KMsCKggvhUduc8YlIHpyXxknuvSdCEZEgQ7_Mth9yg1-puLyPP-6w-C7za9FIfZtS1clJrTsdr9Wa-ujqrnQDrqB-SFtvz9UP3OoatCF_ZPBrePN3F57COr8',
  tripod3110:
    'https://lh3.googleusercontent.com/aida/ALJJyrC7RaOYvjymNuwQrJF7O8ls3u_GILAdwCWs4S-c6H0nI5uPqhWyrNhM1UrLEk_PGpQF0DB-wlnfREGlhGpZc0sntMTHzMFKXt8M3_cKarRbb82Q4wAdiovNtDqLVlWd7m5XzF3HbpX7eKt-tR5hyL1VSSSuK54MhzMhPFVwzeBQuXD_RsvXkAVKWtHO_nd5_QniqiC98LLCgvWLOajixzt33jE_T7C412yqF7n7yaY-M4bLiulX',
  carCharger:
    'https://lh3.googleusercontent.com/aida/ALJJyrCp9vlseYTR70IM_fmB5dg4yyIDwhvbLt-sA36zt6v1nyLslYjiM8sX-xiYfv42SFMkuVnFTJ3yiqkoNHq3-mxICj-QdjrOfkcv1Nj3SkILSUM4E3E3lVgctHYTeKkTs7uOs5Fd3yF0wLeNdo6yhYXyWEqDUiJrUqhuo7bBG299teIigixJw9vh-vgT50QdmLCMBmyWwOq991LkSOYAIon_ZcHT4amQ8HdVqK-krObPCbP1zLYttgQ5vQ',
  ganCharger:
    'https://lh3.googleusercontent.com/aida/ALJJyrCMkDTgXi6rna9F2PPfflDsStEdbN8BpZYOLjX0haUjUcmDNca62kC0v0saXdO3MiyPtdC3yeM-cL6sEmsmkRG4UoRdnH0DAUBf_Bb0TeGumHjcDMJu2cFN7Vaa9AOWnvqyoINFgDiV0-JQOqE98XuhboNlsxdxYSgJwivkhIKbBpZkQi0l4-4t69ukB2X1QoYLbP-cSXfH-tp-Fe4DwaVxRFvWOSxvCSq6g4j2g8_JpWK8JObhhtgNFAaj',
  phoneCase:
    'https://lh3.googleusercontent.com/aida/ALJJyrB9brz0SGfv5SAuiVZIWmm1VgDZDFZ3rWNun-j21C-d7vCr-Pb6-H6Pl3wAh6-Yjs28KLK4twYVcqUtbhSkt9fnx142F3ZAj17TnDOJxR_kYTf3ocYJLU2UmfSrA2pOkb7ba9mBjIWgRtn5d0ey2bhIg7V0Tm-pgYGTOhM5ktz1gjSgnsM1SBGgz17s4VSspPlERfkCH1zDRI1pMwn2iNCtnmJ6iDr8XJ_QuDPTf_NiPlVVz3_khqPZ2g',
  instantCam:
    'https://lh3.googleusercontent.com/aida/ALJJyrDfL7y0fv85ds5gRIMPzkSQ97qJhYhQD2wshCfX1R6I4Xf56zeQeBe7r-RVdzrB7vn8FuGgoAc4zjkzJP6BjLOSvAHdphSrHNgBKeBcteVw1aVOy74WAFEIsTMrddR0mCO073N1O6-VXrA7itwCUGfS4Bb-iTJJuoieMA674rjJapoMldE5xk1RBhDuW7t1BdLoT59xb2cRGrrBlqLlcAIqZMGKablfEvOujqfFpMQX8cxSQofYPjoWcQ',
  flyingDoll:
    'https://lh3.googleusercontent.com/aida/ALJJyrDSe8uEa_KzCvkZMILyuK1TPPVvKOJhUFkakjlFjkHqWGkcGQGZsROEQYcYFiLprwR92vllcXdAuRaPDVRALkEfzOEhDDYpFx5t9y5EVNmc8RZiFGdbUYPtcCOX13JEovbHS6oDX1QIFwRquZPCqFFnLGM20tv_Ij5cTiYNoMC0UQHJHH__iohvxkepQzrIBjAFtrVmvm6weGLocPVqAqpLP3sjX-v4rROegaKT8JeM383xF7ru',
};

export const FILTER_CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'covers', label: 'Covers' },
  { id: 'chargers', label: 'Chargers' },
  { id: 'drones', label: 'Drones' },
  { id: 'gaming', label: 'Gaming' },
  { id: 'lights', label: 'Lights & Lamps' },
  { id: 'tripods', label: 'Tripods' },
  { id: 'gifts', label: 'Gift Items' },
];

export const PRODUCTS: Product[] = [
  {
    id: 's26-brushless-drone',
    name: 'S26 Brushless Drone',
    fullName: 'S26 Brushless Dual-Lens Drone',
    category: 'drones',
    categoryLabel: 'Drones',
    price: 1000,
    image: IMAGES.s26,
    gallery: [IMAGES.s26, IMAGES.e88, IMAGES.tripod3110],
    alt: 'S26 Brushless Foldable Dual Lens Drone',
    description:
      'Brushless foldable dual-lens aerial drone with optical flow hover, 1080P HD camera, and obstacle avoidance. Ready to fly straight out of the case.',
    rating: '4.9',
    reviewsCount: 142,
    badge: 'Best Seller',
    trending: true,
    editions: [
      { id: 'std', label: 'Standard Kit', cartName: 'S26 Brushless Drone (Standard)', price: 1000 },
      { id: 'dual', label: 'Dual Battery', cartName: 'S26 Brushless Drone (Dual Battery)', price: 1000 },
    ],
    specs: [
      { icon: 'camera', label: 'Camera', value: 'Dual Lens HD' },
      { icon: 'battery', label: 'Flight Time', value: '20 mins' },
      { icon: 'speed', label: 'Motors', value: 'Brushless' },
      { icon: 'shield', label: 'Warranty', value: '1 Year' },
    ],
    pairWithIds: ['smart-bt-car-charger', '3110-tripod-stand'],
  },
  {
    id: 'e88-pro-drone',
    name: 'E88 Pro Drone',
    fullName: 'E88 Pro Brushless Foldable HD Drone',
    category: 'drones',
    categoryLabel: 'Drones',
    price: 1000,
    image: IMAGES.e88,
    gallery: [IMAGES.e88, IMAGES.s26, IMAGES.gt3],
    alt: 'E88 Pro Brushless Foldable HD Drone',
    description:
      'Pocket-sized foldable quadcopter featuring altitude hold mode, headless flight control, and Wi-Fi real-time FPV streaming to your smartphone.',
    rating: '4.8',
    reviewsCount: 98,
    editions: [
      { id: 'std', label: 'Single Battery', cartName: 'E88 Pro Drone (Single)', price: 1000 },
      { id: 'pro', label: 'Dual Battery', cartName: 'E88 Pro Drone (Dual)', price: 1000 },
    ],
    specs: [
      { icon: 'camera', label: 'Camera', value: '1080P Wide' },
      { icon: 'battery', label: 'Flight Time', value: '18 mins' },
      { icon: 'speed', label: 'Range', value: '120 meters' },
      { icon: 'shield', label: 'Warranty', value: '1 Year' },
    ],
    pairWithIds: ['65w-gan-charger', '3110-tripod-stand'],
  },
  {
    id: 'gt3-camera-drone',
    name: 'GT3 Camera Drone',
    fullName: 'GT3 Aerial Camera Drone with LED',
    category: 'drones',
    categoryLabel: 'Drones',
    price: 1000,
    image: IMAGES.gt3,
    gallery: [IMAGES.gt3, IMAGES.s26, IMAGES.whale],
    alt: 'GT3 Aerial Camera Drone with LED Light',
    description:
      'Sleek aerial camera drone equipped with integrated night-flight LED strips, one-key takeoff and landing, and 360-degree stunt flips.',
    rating: '4.7',
    reviewsCount: 74,
    editions: [
      { id: 'std', label: 'Standard Pack', cartName: 'GT3 Camera Drone (Standard)', price: 1000 },
      { id: 'case', label: 'With Hard Case', cartName: 'GT3 Camera Drone (Case)', price: 1000 },
    ],
    specs: [
      { icon: 'camera', label: 'Camera', value: 'HD Gimbal' },
      { icon: 'battery', label: 'Flight Time', value: '16 mins' },
      { icon: 'sun', label: 'Lighting', value: 'Night LEDs' },
      { icon: 'shield', label: 'Warranty', value: '1 Year' },
    ],
    pairWithIds: ['smart-bt-car-charger', 'magsafe-armor-case'],
  },
  {
    id: 'whale-1080p-drone',
    name: 'Whale 1080P Drone',
    fullName: 'Whale 1080P HD Camera Drone',
    category: 'drones',
    categoryLabel: 'Drones',
    price: 1000,
    image: IMAGES.whale,
    gallery: [IMAGES.whale, IMAGES.gt3, IMAGES.e88],
    alt: 'Whale 1080P HD Camera Drone',
    description:
      'Aerodynamic beginner-friendly drone with optical flow stability, gesture selfie capture, and durable propeller guards included in the box.',
    rating: '4.8',
    reviewsCount: 63,
    editions: [
      { id: 'std', label: 'Standard Kit', cartName: 'Whale 1080P Drone (Standard)', price: 1000 },
      { id: 'combo', label: 'Extra Blades', cartName: 'Whale 1080P Drone (Combo)', price: 1000 },
    ],
    specs: [
      { icon: 'camera', label: 'Camera', value: '1080P HD' },
      { icon: 'battery', label: 'Battery', value: '1800 mAh' },
      { icon: 'speed', label: 'Stability', value: 'Optical Flow' },
      { icon: 'shield', label: 'Warranty', value: '1 Year' },
    ],
    pairWithIds: ['3110-tripod-stand', '65w-gan-charger'],
  },
  {
    id: 'x9-handheld-console',
    name: 'X9 Handheld Console',
    fullName: 'X9 Handheld Video Game Console',
    category: 'gaming',
    categoryLabel: 'Gaming Consoles',
    price: 1000,
    image: IMAGES.x9,
    gallery: [IMAGES.x9, IMAGES.instantCam, IMAGES.ganCharger],
    alt: 'X9 Handheld Video Game Console 2000+ Games',
    description:
      'Retro-modern portable gaming console preloaded with 2000+ classic arcade titles, vibrant IPS screen, ergonomic grips, and TV-out support.',
    rating: '4.9',
    reviewsCount: 186,
    trending: true,
    editions: [
      { id: 'solo', label: 'Solo Console', cartName: 'X9 Handheld Console (Solo)', price: 1000 },
      { id: 'p2', label: '2-Player Kit', cartName: 'X9 Handheld Console (2-Player)', price: 1000 },
    ],
    specs: [
      { icon: 'gamepad', label: 'Library', value: '2000+ Games' },
      { icon: 'sun', label: 'Display', value: '4.3" IPS HD' },
      { icon: 'battery', label: 'Playtime', value: '6 Hours' },
      { icon: 'shield', label: 'Warranty', value: '1 Year' },
    ],
    pairWithIds: ['65w-gan-charger', 'magsafe-armor-case'],
  },
  {
    id: 'study-led-lamp',
    name: 'Study LED Lamp',
    fullName: 'Study LED Light Lamp',
    category: 'lights',
    categoryLabel: 'Study Lamps',
    price: 1000,
    image: IMAGES.studyLamp,
    gallery: [IMAGES.studyLamp, IMAGES.retroLamp, IMAGES.cubeLamp],
    alt: 'Study LED Light Lamp with Flexible Gooseneck',
    description:
      'Eye-care flicker-free desk lamp with 360-degree flexible gooseneck, 3 color temperature modes, touch dimmer, and built-in pen holder base.',
    rating: '4.8',
    reviewsCount: 115,
    trending: true,
    editions: [
      { id: 'usb', label: 'USB Powered', cartName: 'Study LED Lamp (USB)', price: 1000 },
      { id: 'rech', label: 'Rechargeable', cartName: 'Study LED Lamp (Rechargeable)', price: 1000 },
    ],
    specs: [
      { icon: 'sun', label: 'Color Modes', value: '3 Temperatures' },
      { icon: 'bolt', label: 'Power', value: 'USB-C 5V' },
      { icon: 'ruler', label: 'Neck', value: '360° Flex' },
      { icon: 'shield', label: 'Warranty', value: '1 Year' },
    ],
    pairWithIds: ['65w-gan-charger', 'retro-metal-lamp'],
  },
  {
    id: 'star-master-lamp',
    name: 'Star Master Lamp',
    fullName: 'Star Master Night Light Projector',
    category: 'lights',
    categoryLabel: 'Fancy Lights',
    price: 1000,
    image: IMAGES.starMaster,
    gallery: [IMAGES.starMaster, IMAGES.cubeLamp, IMAGES.dinoLamp],
    alt: 'Star Master LED Night Light Projector',
    description:
      '360-degree rotating galaxy and star ceiling projector with multi-color LED combinations and whisper-quiet motor for bedrooms and gifts.',
    rating: '4.7',
    reviewsCount: 92,
    editions: [
      { id: 'std', label: 'Classic Dome', cartName: 'Star Master Lamp (Classic)', price: 1000 },
      { id: 'bt', label: 'Bluetooth Audio', cartName: 'Star Master Lamp (Speaker)', price: 1000 },
    ],
    specs: [
      { icon: 'sun', label: 'Projection', value: '360° Galaxy' },
      { icon: 'bolt', label: 'Power', value: 'USB / AAA' },
      { icon: 'speed', label: 'Rotation', value: 'Silent Spin' },
      { icon: 'shield', label: 'Warranty', value: '6 Months' },
    ],
    pairWithIds: ['dynamic-cube-lamp', 'dino-egg-smoke-lamp'],
  },
  {
    id: 'dynamic-cube-lamp',
    name: 'Dynamic Cube Lamp',
    fullName: 'Dynamic 16-Color Crystal Cube Lamp',
    category: 'lights',
    categoryLabel: 'Fancy Lights',
    price: 1000,
    image: IMAGES.cubeLamp,
    gallery: [IMAGES.cubeLamp, IMAGES.starMaster, IMAGES.laserLight],
    alt: 'Dynamic 16-Color Crystal Cube Lamp',
    description:
      'Water-ripple acrylic crystal cube projector with 16 RGB colors, remote + touch control, and hypnotic ambient wave reflections.',
    rating: '4.9',
    reviewsCount: 104,
    editions: [
      { id: 'touch', label: 'Touch + Remote', cartName: 'Dynamic Cube Lamp (Remote)', price: 1000 },
      { id: 'duo', label: 'Twin Desk Pack', cartName: 'Dynamic Cube Lamp (Twin)', price: 1000 },
    ],
    specs: [
      { icon: 'sun', label: 'Spectrum', value: '16 RGB Colors' },
      { icon: 'bolt', label: 'Charging', value: 'USB-C' },
      { icon: 'ruler', label: 'Material', value: 'Crystal Cut' },
      { icon: 'shield', label: 'Warranty', value: '1 Year' },
    ],
    pairWithIds: ['star-master-lamp', '12-in-1-laser-light'],
  },
  {
    id: 'retro-metal-lamp',
    name: 'Retro Metal Lamp',
    fullName: 'Retro Metal Frame Touch Lamp',
    category: 'lights',
    categoryLabel: 'Study Lamps',
    price: 1000,
    image: IMAGES.retroLamp,
    gallery: [IMAGES.retroLamp, IMAGES.studyLamp, IMAGES.cubeLamp],
    alt: 'Retro Metal Frame Touch Lamp',
    description:
      'Architectural brushed-metal cordless table lamp with warm ambient glow, 3-level touch dimming, and long-lasting rechargeable cell.',
    rating: '4.8',
    reviewsCount: 68,
    editions: [
      { id: 'matte', label: 'Matte Black', cartName: 'Retro Metal Lamp (Black)', price: 1000 },
      { id: 'brass', label: 'Brushed Gold', cartName: 'Retro Metal Lamp (Gold)', price: 1000 },
    ],
    specs: [
      { icon: 'sun', label: 'Dimming', value: '3-Step Touch' },
      { icon: 'battery', label: 'Battery', value: '12 Hours' },
      { icon: 'ruler', label: 'Chassis', value: 'Alloy Metal' },
      { icon: 'shield', label: 'Warranty', value: '1 Year' },
    ],
    pairWithIds: ['study-led-lamp', '65w-gan-charger'],
  },
  {
    id: '12-in-1-laser-light',
    name: '12-in-1 Laser Light',
    fullName: '12 in 1 RGB Laser Stage Light',
    category: 'lights',
    categoryLabel: 'Fancy Lights',
    price: 1000,
    image: IMAGES.laserLight,
    gallery: [IMAGES.laserLight, IMAGES.cubeLamp, IMAGES.starMaster],
    alt: '12 in 1 RGB Laser Stage Light',
    description:
      'Sound-activated party and studio RGB laser projector featuring 12 built-in geometric patterns, strobe mode, and mounting bracket.',
    rating: '4.7',
    reviewsCount: 57,
    editions: [
      { id: 'std', label: 'Standard Mount', cartName: '12-in-1 Laser Light (Standard)', price: 1000 },
      { id: 'tripod', label: 'With Mini Stand', cartName: '12-in-1 Laser Light (Stand)', price: 1000 },
    ],
    specs: [
      { icon: 'sun', label: 'Patterns', value: '12 RGB Modes' },
      { icon: 'speed', label: 'Sync', value: 'Sound Active' },
      { icon: 'bolt', label: 'Input', value: 'USB 5V' },
      { icon: 'shield', label: 'Warranty', value: '1 Year' },
    ],
    pairWithIds: ['3110-tripod-stand', 'dynamic-cube-lamp'],
  },
  {
    id: 'dino-egg-smoke-lamp',
    name: 'Dino Egg Smoke Lamp',
    fullName: 'Dinosaur Egg 7-Color Smoke Lamp',
    category: 'lights',
    categoryLabel: 'Fancy Lights',
    price: 1000,
    image: IMAGES.dinoLamp,
    gallery: [IMAGES.dinoLamp, IMAGES.starMaster, IMAGES.flyingDoll],
    alt: 'Dinosaur Egg 7-Color Smoke Lamp',
    description:
      'Textured cracked-shell dinosaur egg humidifier and 7-color ambient mist lamp—a standout desk centerpiece and thoughtful tech gift.',
    rating: '4.9',
    reviewsCount: 83,
    editions: [
      { id: 'std', label: 'Wood Stand Kit', cartName: 'Dino Egg Smoke Lamp (Standard)', price: 1000 },
      { id: 'gift', label: 'Gift Box Edition', cartName: 'Dino Egg Smoke Lamp (Gift Box)', price: 1000 },
    ],
    specs: [
      { icon: 'sun', label: 'Ambient LED', value: '7 Colors' },
      { icon: 'speed', label: 'Mist Output', value: 'Ultrasonic' },
      { icon: 'bolt', label: 'Power', value: 'USB-C' },
      { icon: 'shield', label: 'Warranty', value: '6 Months' },
    ],
    pairWithIds: ['star-master-lamp', 'flying-doll-gift'],
  },
  {
    id: '3110-tripod-stand',
    name: '3110 Tripod Stand',
    fullName: '3110 Adjustable 360 Tripod Stand',
    category: 'tripods',
    categoryLabel: 'Tripod Stands',
    price: 1000,
    image: IMAGES.tripod3110,
    gallery: [IMAGES.tripod3110, IMAGES.instantCam, IMAGES.s26],
    alt: '3110 Adjustable 360 Tripod Stand',
    description:
      'Lightweight aluminum 3-way pan-head tripod extending up to 1020mm with bubble level, quick-release plate, and universal phone holder.',
    rating: '4.8',
    reviewsCount: 164,
    trending: true,
    editions: [
      { id: 'std', label: 'With Phone Clip', cartName: '3110 Tripod Stand (Phone Clip)', price: 1000 },
      { id: 'remote', label: '+ BT Shutter', cartName: '3110 Tripod Stand (+ Shutter)', price: 1000 },
    ],
    specs: [
      { icon: 'ruler', label: 'Max Height', value: '102 cm' },
      { icon: 'speed', label: 'Head', value: '360° 3-Way' },
      { icon: 'camera', label: 'Mount', value: 'Phone + DSLR' },
      { icon: 'shield', label: 'Warranty', value: '1 Year' },
    ],
    pairWithIds: ['magsafe-armor-case', 'instant-print-camera'],
  },
  {
    id: 'smart-bt-car-charger',
    name: 'Smart BT Car Charger',
    fullName: 'Smart Bluetooth MP3 Car Charger',
    category: 'chargers',
    categoryLabel: 'Chargers',
    price: 1000,
    image: IMAGES.carCharger,
    gallery: [IMAGES.carCharger, IMAGES.ganCharger, IMAGES.phoneCase],
    alt: 'Smart Bluetooth MP3 Dual USB Car Charger',
    description:
      'Dual-port fast car charger with built-in Bluetooth 5.3 FM transmitter, hands-free mic, and real-time car battery voltage LED readout.',
    rating: '4.8',
    reviewsCount: 112,
    editions: [
      { id: 'std', label: 'Dual USB-A', cartName: 'Smart BT Car Charger (Dual USB)', price: 1000 },
      { id: 'pd', label: 'USB-C PD 30W', cartName: 'Smart BT Car Charger (PD 30W)', price: 1000 },
    ],
    specs: [
      { icon: 'bolt', label: 'Fast Charge', value: 'QC 3.0 + PD' },
      { icon: 'speed', label: 'Bluetooth', value: 'BT 5.3 FM' },
      { icon: 'sun', label: 'Display', value: 'Voltage LED' },
      { icon: 'shield', label: 'Warranty', value: '1 Year' },
    ],
    pairWithIds: ['65w-gan-charger', 'magsafe-armor-case'],
  },
  {
    id: '65w-gan-charger',
    name: '65W GaN Charger',
    fullName: '65W GaN Fast Charger',
    category: 'chargers',
    categoryLabel: 'Chargers',
    price: 1000,
    image: IMAGES.ganCharger,
    gallery: [IMAGES.ganCharger, IMAGES.carCharger, IMAGES.phoneCase],
    alt: '65W GaN Fast Charger',
    description:
      'Compact Gallium Nitride 3-port wall adapter delivering up to 65W USB-C Power Delivery for laptops, tablets, drones, and smartphones.',
    rating: '4.9',
    reviewsCount: 151,
    editions: [
      { id: 'brick', label: 'Adapter Only', cartName: '65W GaN Charger (Adapter)', price: 1000 },
      { id: 'cable', label: '+ 100W Cable', cartName: '65W GaN Charger (+ Cable)', price: 1000 },
    ],
    specs: [
      { icon: 'bolt', label: 'Max Output', value: '65W PD 3.0' },
      { icon: 'speed', label: 'Ports', value: '2x C + 1x A' },
      { icon: 'ruler', label: 'Tech', value: 'GaN Compact' },
      { icon: 'shield', label: 'Warranty', value: '1 Year' },
    ],
    pairWithIds: ['smart-bt-car-charger', 'magsafe-armor-case'],
  },
  {
    id: 'magsafe-armor-case',
    name: 'MagSafe Armor Case',
    fullName: 'MagSafe Armor Smartphone Cover',
    category: 'covers',
    categoryLabel: 'Smartphone Covers',
    price: 1000,
    image: IMAGES.phoneCase,
    gallery: [IMAGES.phoneCase, IMAGES.ganCharger, IMAGES.tripod3110],
    alt: 'MagSafe Armor Smartphone Cover',
    description:
      'Shock-absorbing matte polycarbonate shell with raised camera bezel, N52 magnetic ring lock, and anti-slip tactile side rails.',
    rating: '4.8',
    reviewsCount: 129,
    editions: [
      { id: 'matte', label: 'Stealth Black', cartName: 'MagSafe Armor Case (Black)', price: 1000 },
      { id: 'orange', label: 'Apex Orange', cartName: 'MagSafe Armor Case (Orange)', price: 1000 },
    ],
    specs: [
      { icon: 'shield', label: 'Drop Rating', value: '3m Military' },
      { icon: 'bolt', label: 'Magnet', value: 'N52 MagSafe' },
      { icon: 'camera', label: 'Bezel', value: 'Raised Lip' },
      { icon: 'ruler', label: 'Finish', value: 'Anti-Fingerprint' },
    ],
    pairWithIds: ['65w-gan-charger', '3110-tripod-stand'],
  },
  {
    id: 'instant-print-camera',
    name: 'Instant Print Camera',
    fullName: 'Digital Instant Print Camera',
    category: 'gifts',
    categoryLabel: 'Gift Items',
    price: 1000,
    image: IMAGES.instantCam,
    gallery: [IMAGES.instantCam, IMAGES.tripod3110, IMAGES.flyingDoll],
    alt: 'Digital Instant Print Camera',
    description:
      'Inkless thermal instant-print digital camera for creative gifts, events, and travel journals—snaps 1080P video and prints monochrome photos in seconds.',
    rating: '4.9',
    reviewsCount: 89,
    editions: [
      { id: 'std', label: 'Camera + 2 Rolls', cartName: 'Instant Print Camera (2 Rolls)', price: 1000 },
      { id: 'gift', label: 'Gift Bundle (5 Rolls)', cartName: 'Instant Print Camera (5 Rolls)', price: 1000 },
    ],
    specs: [
      { icon: 'camera', label: 'Sensor', value: '12MP + 1080P' },
      { icon: 'speed', label: 'Print Tech', value: 'Inkless Thermal' },
      { icon: 'battery', label: 'Battery', value: '1000 mAh' },
      { icon: 'shield', label: 'Warranty', value: '1 Year' },
    ],
    pairWithIds: ['3110-tripod-stand', 'flying-doll-gift'],
  },
  {
    id: 'flying-doll-gift',
    name: 'Flying Doll Gift',
    fullName: 'Hand-Sensor Flying Doll Gift',
    category: 'gifts',
    categoryLabel: 'Gift Items',
    price: 1000,
    image: IMAGES.flyingDoll,
    gallery: [IMAGES.flyingDoll, IMAGES.dinoLamp, IMAGES.instantCam],
    alt: 'USB Rechargeable Hand-Sensor Flying Doll',
    description:
      'Infrared hand-induction hovering gift toy with soft safety blades, LED glow skirt, and USB quick recharge—an instant crowd-pleaser.',
    rating: '4.7',
    reviewsCount: 77,
    editions: [
      { id: 'std', label: 'Standard Box', cartName: 'Flying Doll Gift (Standard)', price: 1000 },
      { id: 'wrap', label: 'Gift Wrapped', cartName: 'Flying Doll Gift (Wrapped)', price: 1000 },
    ],
    specs: [
      { icon: 'speed', label: 'Control', value: 'IR Hand Sensor' },
      { icon: 'bolt', label: 'Charging', value: 'USB 25 mins' },
      { icon: 'sun', label: 'Lighting', value: 'LED Skirt' },
      { icon: 'shield', label: 'Safety', value: 'Auto-Stop' },
    ],
    pairWithIds: ['dino-egg-smoke-lamp', 'instant-print-camera'],
  },
];

export const DEFAULT_PRODUCT_PRICES: Record<string, number> = Object.fromEntries(
  PRODUCTS.map((p) => [p.id, p.price])
);

export function applyPriceOverrides(
  products: Product[],
  overrides: Record<string, number>
): Product[] {
  return products.map((product) => {
    const basePrice =
      overrides[product.id] !== undefined ? overrides[product.id] : product.price;
    return {
      ...product,
      price: basePrice,
      editions: product.editions.map((edition) => {
        const editionKey = `${product.id}:${edition.id}`;
        const editionPrice =
          overrides[editionKey] !== undefined ? overrides[editionKey] : basePrice;
        return {
          ...edition,
          price: editionPrice,
        };
      }),
    };
  });
}

export function getProductById(id: string, products: Product[] = PRODUCTS): Product {
  return products.find((p) => p.id === id) || products[0];
}
