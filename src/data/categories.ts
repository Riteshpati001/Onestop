import { Category } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'cameras',
    name: 'Cameras',
    slug: 'cameras',
    tagline: 'Mirrorless • Cinema • Hybrid Full Frame',
    description: 'Cutting-edge mirrorless and digital camera bodies from Sony, Canon, Nikon, and Fujifilm designed for high dynamic range, fast autofocus, and cinematic color fidelity.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80',
    itemCount: 14,
    featuredSpecs: ['Full-Frame & APS-C', '4K 120p / 8K Raw', 'In-Body Stabilization (IBIS)']
  },
  {
    id: 'lenses',
    name: 'Lenses',
    slug: 'lenses',
    tagline: 'Prime • Zoom • Cine • Macro',
    description: 'Ultra-sharp optics and fast aperture glass spanning ultra-wide architectural primes to fast f/1.2 portrait glass and telephoto zooms from G Master, RF L, Z-Nikkor, and Sigma Art.',
    image: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=1200&q=80',
    itemCount: 18,
    featuredSpecs: ['f/1.2 to f/2.8 Constant', 'Weather Sealed Optics', 'Linear Motor AF']
  },
  {
    id: 'video',
    name: 'Video & Cinema',
    slug: 'video',
    tagline: 'Cinema Bodies • Gimbals • Wireless Transmitters',
    description: 'Professional filmmaking tools including 3-axis stabilization gimbals, cage systems, director monitors, and dedicated cine cameras ready for production sets.',
    image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1200&q=80',
    itemCount: 12,
    featuredSpecs: ['Payload up to 4.5kg', 'Active Cooling FX Line', 'LiDAR Autofocus Systems']
  },
  {
    id: 'audio',
    name: 'Audio Gear',
    slug: 'audio',
    tagline: 'Wireless Mics • Shotguns • Field Recorders',
    description: 'Broadcast-grade audio solutions with 32-bit float onboard recording, ultra-low noise preamps, and dual-channel wireless transmitters for crisp dialogue recording.',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80',
    itemCount: 9,
    featuredSpecs: ['32-bit Float Recording', '260m Transmission Range', 'GainAssist DSP']
  },
  {
    id: 'lighting',
    name: 'Studio Lighting',
    slug: 'lighting',
    tagline: 'COB LED • Speedlights • Softboxes & Lanterns',
    description: 'High-CRI continuous studio lights, portable RGB light tubes, on-camera speedlights, bowens mount softboxes, and heavy-duty c-stands for commercial and portrait studios.',
    image: 'https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?auto=format&fit=crop&w=1200&q=80',
    itemCount: 11,
    featuredSpecs: ['CRI 96+ / TLCI 97+', 'Bowens Mount Standard', 'App Control & DMX']
  },
  {
    id: 'accessories',
    name: 'Accessories',
    slug: 'accessories',
    tagline: 'Carbon Tripods • CFexpress • Camera Bags • Batteries',
    description: 'Essential field gear including high-speed memory cards (V90 / CFexpress), fluid-head video tripods, rugged weatherproof backpacks, OEM batteries, and cleaning kits.',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80',
    itemCount: 22,
    featuredSpecs: ['1700MB/s Read Speed', 'Carbon Fiber Legs', 'All-Weather Cordura Bags']
  }
];
