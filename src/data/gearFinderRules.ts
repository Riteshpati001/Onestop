import { PRODUCTS } from './products';
import { GearPackageRecommendation } from '../types';

export const CREATION_PURPOSES = [
  {
    id: 'weddings',
    title: 'Weddings & Events',
    icon: '💍',
    description: 'High-speed bursts, dual card backup, low-light reception halls, and cinematic highlight reels.',
    primaryNeeds: ['Dual Card Slots', 'Fast f/1.2 - f/2.8 Glass', 'Reliable Dual AF', 'Portable Strobes']
  },
  {
    id: 'youtube',
    title: 'YouTube & Vlogging',
    icon: '🎥',
    description: 'Crisp 4K video, flip screens, ultra-clear wireless lav audio, and continuous daylight lighting.',
    primaryNeeds: ['Vari-Angle Screen', '32-Bit Float Wireless Mic', 'Soft Studio Light', 'Fast Autofocus']
  },
  {
    id: 'cinematography',
    title: 'Films & Commercials',
    icon: '🎬',
    description: '10-bit / 12-bit Log footage, active fan cooling, heavy gimbal stabilization, and cine primes.',
    primaryNeeds: ['S-Cinetone / Canon Log 3', 'Gimbal Stabilization', 'XLR Audio Inputs', 'High Dynamic Range']
  },
  {
    id: 'photography',
    title: 'Portraits & Studio',
    icon: '📸',
    description: 'High resolution sensors, creamy depth of field bokeh, precise TTL strobes, and color accuracy.',
    primaryNeeds: ['33MP - 45MP+ Sensor', 'Sharp Prime Optics', 'TTL Flash Triggers', 'High Dynamic Range']
  },
  {
    id: 'travel',
    title: 'Travel & Documentary',
    icon: '🏞️',
    description: 'Lightweight compact chassis, rugged weather-sealing, all-in-one zoom lenses, and carbon tripods.',
    primaryNeeds: ['Compact Weight', 'Film Simulations / Color', 'Weather Resistance', 'Travel Carbon Tripod']
  }
];

export const EXPERIENCE_LEVELS = [
  {
    id: 'Beginner',
    label: 'Beginner / First Camera',
    description: 'Looking for an intuitive, easy-to-master setup that dramatically beats smartphones.'
  },
  {
    id: 'Intermediate',
    label: 'Intermediate / Upgrading Creator',
    description: 'Expanding into client projects, YouTube channels, and semi-professional shoots.'
  },
  {
    id: 'Professional',
    label: 'Professional / Studio Owner',
    description: 'Need dual slots, active cooling, flagship autofocus, and rock-solid broadcast reliability.'
  }
];

export const BUDGET_TIERS = [
  {
    id: 'starter',
    label: 'Starter Setup',
    rangeDisplay: 'Under ₹1.2 Lakhs',
    note: 'Balanced camera body + kit/prime lens + essential audio'
  },
  {
    id: 'prosumer',
    label: 'Creator Mid-Tier',
    rangeDisplay: '₹1.2L – ₹2.8 Lakhs',
    note: 'Full-frame / high-end APS-C + f/2.8 zoom or prime + wireless mic'
  },
  {
    id: 'flagship',
    label: 'Commercial & Flagship Pro',
    rangeDisplay: '₹2.8 Lakhs +',
    note: 'Top cinema/hybrid body + G Master/L-Series optics + RS3 Pro gimbal + 32-bit audio'
  }
];

export function getRecommendedGearPackage(
  purposeId: string,
  experience: string,
  budgetTier: string
): GearPackageRecommendation {
  const findProduct = (id: string) => PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

  if (purposeId === 'weddings') {
    if (budgetTier === 'flagship' || experience === 'Professional') {
      return {
        id: 'wedding-flagship',
        title: 'Ultimate Wedding Cinema & Stills Rig',
        targetRole: 'Lead Wedding Filmmaker & High-End Portraitist',
        description: 'A relentless powerhouse combination designed to handle dim mandap lighting, fast wedding baraat dances, and high-dynamic range bridal portraits without missing a beat.',
        camera: findProduct('sony-a7-iv'),
        lens: findProduct('sony-24-70-gm2'),
        audioLighting: findProduct('godox-ad200pro'),
        accessory: findProduct('sandisk-cfexpress-160gb'),
        estimatedBudgetNote: 'Custom quote available with authorized warranty & in-store bundle discount',
        whyThisSetup: [
          '33MP sensor allows severe cropping during fast ceremonies without detail loss.',
          'f/2.8 GM II covers 90% of entire wedding day from wide decor shots to candid portraits.',
          'Godox AD200Pro overpowers harsh ambient stage lights with High-Speed Sync (HSS).',
          'VPG-200 CFexpress card guarantees no buffer freezes during key garland exchange bursts.'
        ]
      };
    } else {
      return {
        id: 'wedding-prosumer',
        title: 'Fast-Paced Wedding & Event Kit',
        targetRole: 'Event Videographer & Second Shooter',
        description: 'Blistering 40 fps burst rate paired with Sigma Art f/2.8 sharpness and Godox lighting for all-round coverage.',
        camera: findProduct('canon-eos-r6-mk2'),
        lens: findProduct('sigma-24-70-art'),
        audioLighting: findProduct('godox-ad200pro'),
        accessory: findProduct('dji-rs3-pro'),
        estimatedBudgetNote: 'Contact One Stop for seasonal wedding package bundle pricing',
        whyThisSetup: [
          'Up to 8 stops of coordinated IBIS keeps handheld candid walkabouts super steady.',
          'Sigma Art II provides flagship optical performance at a highly accessible price point.',
          'Wireless TTL flash integration keeps your moving camera free of heavy cables.'
        ]
      };
    }
  }

  if (purposeId === 'cinematography') {
    return {
      id: 'cinema-production',
      title: 'Commercial Cinema & Narrative Production Kit',
      targetRole: 'Director of Photography / Commercial Filmmaker',
      description: 'Dedicated active-cooled full-frame cinema body with XLR audio handle, 3-axis LiDAR gimbal, and 32-bit float wireless microphones.',
      camera: findProduct('sony-fx3-cinema'),
      lens: findProduct('sony-24-70-gm2'),
      audioLighting: findProduct('rode-wireless-pro'),
      accessory: findProduct('dji-rs3-pro'),
      estimatedBudgetNote: 'Special pricing for verified production houses & GST invoices',
      whyThisSetup: [
        'Active cooling fan allows unlimited 4K 120fps recording in Odisha summer weather without overheating.',
        'Dual Base ISO (800 / 12,800) captures clean night cityscapes and mood lighting.',
        'Included XLR handle allows top-tier broadcast shotgun mics to plug straight in.',
        'DJI RS3 Pro keeps complex cinematic camera sweeps perfectly balanced.'
      ]
    };
  }

  if (purposeId === 'youtube') {
    return {
      id: 'creator-studio',
      title: 'High-Impact YouTube & Podcast Creator Studio',
      targetRole: 'Content Creator, Educator & Podcaster',
      description: 'A plug-and-play studio setup with pristine 4K video, daylight balanced studio lighting, and clip-and-forget 32-bit float audio.',
      camera: findProduct('fujifilm-xt5'),
      lens: findProduct('sigma-24-70-art'),
      audioLighting: findProduct('rode-wireless-pro'),
      accessory: findProduct('godox-sl100d-kit'),
      estimatedBudgetNote: 'Complete studio bundle quotation ready on WhatsApp',
      whyThisSetup: [
        'Fujifilm film simulations provide ready-to-publish colors with zero grading required.',
        '32-bit float audio guarantees your voice never clips or distorts, even with unexpected shouts.',
        'Godox 100W daylight COB creates soft, professional studio lighting with CRI 96+.',
        'Compact footprint perfect for home offices and desk podcast tables.'
      ]
    };
  }

  if (purposeId === 'travel') {
    return {
      id: 'travel-documentary',
      title: 'Lightweight Travel & Street Heritage Kit',
      targetRole: 'Travel Photographer & Documentary Storyteller',
      description: 'A tactile, weather-sealed retro body with high-resolving sensor and ultra-compact carbon fiber tripod that fits effortlessly into a backpack.',
      camera: findProduct('fujifilm-xt5'),
      lens: findProduct('sigma-24-70-art'),
      audioLighting: findProduct('rode-wireless-pro'),
      accessory: findProduct('manfrotto-befree-gt'),
      estimatedBudgetNote: 'Travel bundle with extra OEM battery & card available in-store',
      whyThisSetup: [
        'Weighs under 2.2kg for the entire kit including carbon tripod and audio.',
        'Analog dials allow instant adjustments without diving into digital touch menus.',
        'Manfrotto 90° center column allows unique top-down food and ground-level perspective shots.'
      ]
    };
  }

  // Default Photography / Portraits
  return {
    id: 'portrait-master',
    title: 'High-Resolution Portrait & Commercial Stills Kit',
    targetRole: 'Studio Portraitist, Editorial & Fashion Photographer',
    description: 'High megapixel resolving sensor paired with fast f/1.2 aperture glass and portable wireless flash power for three-dimensional subject isolation.',
    camera: findProduct('canon-eos-r6-mk2'),
    lens: findProduct('canon-rf-50-f12l'),
    audioLighting: findProduct('godox-ad200pro'),
    accessory: findProduct('manfrotto-befree-gt'),
    estimatedBudgetNote: 'Consult Sandeep Bajpyee at One Stop for hands-on lens trial before purchase',
    whyThisSetup: [
      'f/1.2 optical sharpness provides dreamy cinematic background separation.',
      'Dual Pixel CMOS AF II tracks model pupils even through sunglasses or hats.',
      'Godox strobe enables studio lighting in outdoor Bhubaneswar locations with ease.'
    ]
  };
}
