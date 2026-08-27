import { BusinessInfo } from '../types';

export const BUSINESS_INFO: BusinessInfo = {
  name: 'One Stop',
  tagline: 'Cameras, Lenses & Professional Photography Equipment',
  category: 'Camera & Photography Equipment Store',
  manager: 'Sandeep Bajpyee',
  phone: '0674 259 8226',
  phoneRaw: '+916742598226',
  email: 'onestopodisha@gmail.com',
  whatsappNumber: '916742598226', // Formatted for direct wa.me
  address: {
    line1: 'Plot No. 224, Venus, MN Lane',
    line2: 'Bapuji Nagar',
    city: 'Bhubaneswar',
    state: 'Odisha',
    pincode: '751009',
    googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.645938472918!2d85.8341579!3d20.2735749!2m3!1f0!2f0!3f0!3m2!1i1024!2f768!4f13.1!3m3!1m2!1s0x3a19a791a84f3319%3A0xb00f1c65b16ea988!2sBapuji%20Nagar%2C%20Bhubaneswar%2C%20Odisha%20751009!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
    googleMapsDirectUrl: 'https://maps.google.com/?q=Plot+No.+224,+Venus,+MN+Lane,+Bapuji+Nagar,+Bhubaneswar,+Odisha+751009',
  },
  openingHours: [
    { days: 'Monday – Saturday', hours: '10:00 AM – 08:30 PM', statusNote: 'Full Store & Demo Room Active' },
    { days: 'Sunday', hours: '11:00 AM – 06:00 PM', statusNote: 'Sales & Consultations' }
  ]
};

export const AUTHORIZED_BRANDS = [
  { name: 'Sony Alpha', logo: 'SONY', description: 'Mirrorless Bodies & G Master Lenses' },
  { name: 'Canon', logo: 'Canon', description: 'EOS R Series & Cinema EOS' },
  { name: 'Nikon', logo: 'Nikon', description: 'Z-Mount Full Frame & DX Line' },
  { name: 'Fujifilm', logo: 'FUJIFILM', description: 'X-Series & GFX Large Format' },
  { name: 'DJI Pro', logo: 'DJI', description: 'Gimbals, Ronin & Wireless Video' },
  { name: 'Røde', logo: 'RØDE', description: 'Wireless PRO, Shotguns & Broadcast' },
  { name: 'Godox', logo: 'Godox', description: 'Studio Strobes, COB Continuous & Modifiers' },
  { name: 'Sigma', logo: 'SIGMA', description: 'Art, Contemporary & Cine Primes' },
  { name: 'Manfrotto', logo: 'Manfrotto', description: 'Tripods, Fluid Video Heads & Bags' },
  { name: 'SanDisk Pro', logo: 'SanDisk', description: 'CFexpress Type A/B & V90 SDXC' },
];
