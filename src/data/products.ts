import { CategoryId, Product } from '../types/store';

export const HERO_IMAGE_URL = '/images/s26_drone.jpg';
export const IMAGES = {
  s26: '/images/s26_drone.jpg',
  e88: '/images/e88_drone.jpg',
  gt3: '/images/gt3_drone.jpg',
  whale: '/images/whale_drone.jpg',
  x9: '/images/x9_console.jpg',
  studyLamp: '/images/study_led_lamp.jpg',
  starMaster: '/images/star_master_lamp.jpg',
  cubeLamp: '/images/dynamic_cube_lamp.jpg',
  retroLamp: '/images/retro_metal_lamp.jpg',
  laserLight: '/images/laser_stage_light.jpg',
  dinoLamp: '/images/dino_smoke_lamp.jpg',
  tripod3110: '/images/tripod_3110.jpg',
  carCharger: '/images/bt_car_charger.jpg',
  ganCharger: '/images/prod_gan_charger.jpg',
  phoneCase: '/images/prod_phone_case.jpg',
  instantCam: '/images/instant_camera.jpg',
  flyingDoll: '/images/flying_doll.jpg',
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
