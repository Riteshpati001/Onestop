import { Product } from '../types';

export const PRODUCTS: Product[] = [
  // --- CAMERAS ---
  {
    id: 'sony-a7-iv',
    slug: 'sony-alpha-7-iv',
    name: 'Sony Alpha 7 IV',
    brand: 'Sony',
    category: 'cameras',
    tagline: '33MP Full-Frame Hybrid Powerhouse',
    description: 'The definitive hybrid camera featuring a 33MP Exmor R sensor, BIONZ XR processing engine, 4K 60p 10-bit 4:2:2 recording, and next-generation real-time eye AF for human, animal, and bird tracking.',
    priceDisplay: 'Price on Request',
    isPriceOnRequest: true,
    availability: 'In Stock at Store',
    rating: 4.9,
    reviewCount: 42,
    badge: 'Best Seller',
    isFeatured: true,
    heroImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?auto=format&fit=crop&w=1000&q=80'
    ],
    keySpecs: [
      { label: 'Sensor', value: '33MP Full-Frame Exmor R CMOS' },
      { label: 'Video', value: '4K 60p 10-Bit 4:2:2 / S-Cinetone' },
      { label: 'Stabilization', value: '5-Axis Optical In-Body (5.5 stops)' },
      { label: 'Autofocus', value: '759 Phase-Detection AF Points' },
      { label: 'ISO Range', value: '100-51200 (Exp. 50-204800)' },
      { label: 'Card Slots', value: 'Dual Slots (CFexpress Type A / SDXC)' }
    ],
    highlights: [
      'Real-Time Eye AF for Humans, Animals & Birds in Stills and Video',
      'S-Cinetone & S-Log3 color profiles for cinematic workflow',
      'Vari-angle touch LCD screen with intuitive touch menus',
      'Advanced heat dissipation for extended 4K continuous shooting'
    ],
    boxContents: [
      'Sony Alpha 7 IV Camera Body',
      'Sony NP-FZ100 Rechargeable Battery',
      'AC Adapter & Power Cord',
      'Shoulder Strap',
      'Body Cap & Multi-Interface Shoe Cap',
      'USB-A to USB-C Cable'
    ],
    bestFor: ['Wedding Photography', 'Commercial Filmmaking', 'Creator & YouTube', 'Portraiture'],
    experienceLevel: 'Intermediate'
  },
  {
    id: 'canon-eos-r6-mk2',
    slug: 'canon-eos-r6-mark-ii',
    name: 'Canon EOS R6 Mark II',
    brand: 'Canon',
    category: 'cameras',
    tagline: '24.2MP 40fps High-Speed Full-Frame Master',
    description: 'Blistering 40 fps electronic shutter, 6K oversampled uncropped 4K 60p video, and Dual Pixel CMOS AF II with deep learning subject detection. The ultimate high-speed camera for wedding and event filmmakers.',
    priceDisplay: 'Price on Request',
    isPriceOnRequest: true,
    availability: 'In Stock at Store',
    rating: 4.8,
    reviewCount: 29,
    badge: 'Popular Choice',
    isFeatured: true,
    heroImage: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80'
    ],
    keySpecs: [
      { label: 'Sensor', value: '24.2MP Full-Frame CMOS' },
      { label: 'Continuous Burst', value: 'Up to 40 fps Electronic / 12 fps Mech.' },
      { label: 'Video', value: '6K Oversampled 4K 60p 10-bit Canon Log 3' },
      { label: 'Stabilization', value: 'Up to 8.0 Stops Coordinated IS' },
      { label: 'Autofocus', value: 'Dual Pixel CMOS AF II with AI Detection' },
      { label: 'Card Slots', value: 'Dual SD/SDHC/SDXC (UHS-II)' }
    ],
    highlights: [
      'No 30-minute recording limit for lengthy ceremonies and speeches',
      'Canon Log 3 and HDR PQ for expanded color grading latitude',
      'Subject detection for horses, aircraft, trains, cars, animals, humans',
      'Pre-recording burst mode capturing 0.5s before shutter press'
    ],
    boxContents: [
      'Canon EOS R6 Mark II Body',
      'Canon LP-E6NH Battery Pack',
      'LC-E6 Battery Charger',
      'Neck Strap ER-EOS R6 II',
      'Camera Cover R-F-5'
    ],
    bestFor: ['Weddings', 'Action & Sports', 'Corporate Video', 'Wildlife'],
    experienceLevel: 'Professional'
  },
  {
    id: 'sony-fx3-cinema',
    slug: 'sony-fx3-cinema-line',
    name: 'Sony FX3 Cinema Line',
    brand: 'Sony',
    category: 'cameras',
    tagline: 'Compact Full-Frame Cinema Camera with Active Cooling',
    description: 'Designed for solo creators and indie cinematographers, the FX3 combines 4K 120p full-frame recording with an internal active cooling fan, XLR handle unit, cage-free mounting threads, and 15+ stops of dynamic range.',
    priceDisplay: 'Price on Request',
    isPriceOnRequest: true,
    availability: 'Available in 24-48h',
    rating: 5.0,
    reviewCount: 38,
    badge: 'Flagship Cinema',
    isFeatured: true,
    heroImage: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80'
    ],
    keySpecs: [
      { label: 'Sensor', value: '12.1MP Full-Frame Exmor R BSI CMOS' },
      { label: 'Video', value: 'UHD 4K up to 120p / 1080p up to 240p' },
      { label: 'Color Science', value: 'S-Cinetone, S-Log3/S-Gamut3, Custom LUTs' },
      { label: 'Audio', value: 'Detachable XLR Handle Unit Included' },
      { label: 'ISO', value: 'Dual Base ISO (800 / 12800)' },
      { label: 'Cooling', value: 'Internal Active Fan for Unlimited 4K60p' }
    ],
    highlights: [
      '1/4"-20 uncaged accessory mount points right on the magnesium chassis',
      'Dual Base ISO 800 & 12,800 for pristine clean low-light capture',
      'Cine EI workflow mode and custom user LUT preview support',
      'Tally lights on front, rear, and top for clear recording confidence'
    ],
    boxContents: [
      'Sony FX3 Cinema Line Body',
      'XLR Handle Unit with 2x XLR/TRS inputs',
      'NP-FZ100 Battery & BC-QZ1 Charger',
      'Body Cap & Handle Shoe Cap',
      'USB-A to USB-C Cable'
    ],
    bestFor: ['Cinematography', 'Music Videos', 'Documentaries', 'High-End Weddings'],
    experienceLevel: 'Professional'
  },
  {
    id: 'fujifilm-xt5',
    slug: 'fujifilm-x-t5',
    name: 'Fujifilm X-T5',
    brand: 'Fujifilm',
    category: 'cameras',
    tagline: '40.2MP X-Trans Sensor in a Classic Dial Body',
    description: 'Pure photography heritage. Featuring the revolutionary 40.2MP X-Trans CMOS 5 HR sensor, 3-way tilting LCD, dedicated analog dials for shutter speed and ISO, and iconic Fujifilm Film Simulations.',
    priceDisplay: 'Price on Request',
    isPriceOnRequest: true,
    availability: 'In Stock at Store',
    rating: 4.9,
    reviewCount: 31,
    badge: 'Creator Favorite',
    isFeatured: true,
    heroImage: 'https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?auto=format&fit=crop&w=1000&q=80'
    ],
    keySpecs: [
      { label: 'Sensor', value: '40.2MP APS-C X-Trans CMOS 5 HR' },
      { label: 'Video', value: '6.2K 30p / 4K 60p 10-bit 4:2:2 F-Log2' },
      { label: 'Stabilization', value: '7.0 Stops 5-Axis In-Body IS' },
      { label: 'Display', value: '3-Way Tilting Touchscreen LCD' },
      { label: 'Film Simulations', value: '19 Modes including Nostalgic Neg & Classic Chrome' },
      { label: 'Weight', value: '557g Lightweight Compact Body' }
    ],
    highlights: [
      'Iconic mechanical analog dials for tactile, intuitive exposure control',
      '19 built-in Film Simulation recipes with direct JPEG grain and tone curve adjustments',
      'Ultra-high 1/180,000s electronic shutter speed for wide aperture sunlight shooting',
      'Weather-resistant magnesium body sealed at 56 points'
    ],
    boxContents: [
      'Fujifilm X-T5 Mirrorless Body (Black/Silver)',
      'NP-W235 Li-ion Battery',
      'AC Power Adapter & USB Cable',
      'Headphone Adapter',
      'Shoulder Strap'
    ],
    bestFor: ['Street Photography', 'Travel & Documentary', 'Portraits', 'Fashion'],
    experienceLevel: 'Intermediate'
  },
  {
    id: 'nikon-z8',
    slug: 'nikon-z8',
    name: 'Nikon Z8',
    brand: 'Nikon',
    category: 'cameras',
    tagline: '45.7MP True Hybrid Flagship Performance',
    description: 'The powerhouse baby Z9 in a 30% smaller body. Featuring a 45.7MP stacked CMOS sensor with zero mechanical shutter distortion, 8K 60p internal RAW video, and deep-learning 3D tracking autofocus.',
    priceDisplay: 'Price on Request',
    isPriceOnRequest: true,
    availability: 'Available in 24-48h',
    rating: 5.0,
    reviewCount: 22,
    badge: 'Pro Tier',
    isFeatured: false,
    heroImage: 'https://images.unsplash.com/photo-1589873964470-663002994bb0?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1589873964470-663002994bb0?auto=format&fit=crop&w=1000&q=80'
    ],
    keySpecs: [
      { label: 'Sensor', value: '45.7MP Stacked Full-Frame CMOS (No Mech Shutter)' },
      { label: 'Video', value: '8.3K 60p N-RAW & 4.1K ProRes RAW Internal' },
      { label: 'Speed', value: 'Up to 120 fps Stills Burst' },
      { label: 'Autofocus', value: '493-Point Phase Detect with 9 Subject Types' },
      { label: 'Viewfinder', value: 'Real-Life Zero Blackout EVF (3000 nits)' },
      { label: 'Card Slots', value: '1x CFexpress Type B + 1x SDXC (UHS-II)' }
    ],
    highlights: [
      'Internal 12-bit N-RAW & ProRes RAW HQ without external recorders',
      'Full sensor blackout-free live viewfinder tracking',
      'Illuminated rear buttons for nighttime and theater shoot setups',
      'Pro-grade weather resistance tested to -10°C'
    ],
    boxContents: [
      'Nikon Z8 Camera Body',
      'EN-EL15c Rechargeable Li-ion Battery',
      'MH-25a Battery Charger',
      'Nikon AN-DC26 Strap',
      'BF-N1 Body Cap'
    ],
    bestFor: ['Wildlife & Birding', 'High-End Fashion', 'Commercial Cinema', 'Sports'],
    experienceLevel: 'Professional'
  },

  // --- LENSES ---
  {
    id: 'sony-24-70-gm2',
    slug: 'sony-fe-24-70mm-f28-gm-ii',
    name: 'Sony FE 24-70mm f/2.8 GM II',
    brand: 'Sony',
    category: 'lenses',
    tagline: 'The World’s Lightest f/2.8 Standard Zoom',
    description: 'Redesigned from the ground up, the G Master II delivers prime-like sharpness across the zoom range, four XD linear motors for lightning-fast AF, dedicated aperture ring with click/de-click switch, and 22% weight reduction.',
    priceDisplay: 'Price on Request',
    isPriceOnRequest: true,
    availability: 'In Stock at Store',
    rating: 5.0,
    reviewCount: 36,
    badge: 'G Master',
    isFeatured: true,
    heroImage: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=1000&q=80'
    ],
    keySpecs: [
      { label: 'Focal Length', value: '24-70mm Full-Frame' },
      { label: 'Aperture', value: 'Constant f/2.8 to f/22' },
      { label: 'Diaphragm', value: '11-Blade Circular Aperture' },
      { label: 'AF Motors', value: '4x XD Linear Motors' },
      { label: 'Min. Focus', value: '0.21m (wide) / 0.30m (tele)' },
      { label: 'Weight', value: '695g (Ultra lightweight)' }
    ],
    highlights: [
      'Extreme Aspherical (XA) and Super ED elements eliminate chromatic aberration',
      'Nano AR Coating II suppresses ghosting and flares in backlit scenes',
      'Aperture click toggle and iris lock switch optimized for filmmakers',
      'Dust and moisture resistant design with fluorine front element'
    ],
    boxContents: [
      'Sony FE 24-70mm f/2.8 GM II Lens',
      'ALC-SH168 Lens Hood with filter window',
      'Front & Rear Lens Caps',
      'Padded Lens Case & Strap'
    ],
    bestFor: ['Weddings', 'Events', 'Cinematography', 'Editorial Portraits'],
    experienceLevel: 'Professional'
  },
  {
    id: 'canon-rf-50-f12l',
    slug: 'canon-rf-50mm-f12-l-usm',
    name: 'Canon RF 50mm f/1.2 L USM',
    brand: 'Canon',
    category: 'lenses',
    tagline: 'Legendary Bokeh & Ultra-Sharp Portrait Prime',
    description: 'An optical masterpiece for the Canon EOS R system. Delivers creamy, three-dimensional bokeh, exceptional edge-to-edge sharpness wide open at f/1.2, and customizable lens control ring.',
    priceDisplay: 'Price on Request',
    isPriceOnRequest: true,
    availability: 'In Stock at Store',
    rating: 4.9,
    reviewCount: 27,
    badge: 'Pro Prime',
    isFeatured: false,
    heroImage: 'https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?auto=format&fit=crop&w=1000&q=80'
    ],
    keySpecs: [
      { label: 'Focal Length', value: '50mm Standard Prime' },
      { label: 'Max Aperture', value: 'f/1.2 Ultra Fast' },
      { label: 'Lens Elements', value: '15 Elements in 9 Groups (3 Aspherical, 1 UD)' },
      { label: 'Control Ring', value: 'Customizable (ISO, Shutter, Exposure Comp.)' },
      { label: 'Filter Size', value: '77mm' }
    ],
    highlights: [
      'Unmatched low-light capability and shallow depth of field isolation',
      'Ring USM motor for fast, whisper-quiet autofocus',
      'Weather-resistant L-series construction'
    ],
    boxContents: ['Canon RF 50mm f/1.2 L Lens', 'ES-83 Lens Hood', 'Lens Case LP1319', 'Caps'],
    bestFor: ['Bridal Portraits', 'Fashion & Beauty', 'Low-Light Events'],
    experienceLevel: 'Professional'
  },
  {
    id: 'sigma-24-70-art',
    slug: 'sigma-24-70mm-f28-dg-dn-art-ii',
    name: 'Sigma 24-70mm f/2.8 DG DN II Art (E / L Mount)',
    brand: 'Sigma',
    category: 'lenses',
    tagline: 'Exceptional Optical Value & Flagship Art Quality',
    description: 'Sigma’s latest flagship standard zoom offering staggering resolving power, HLA linear motor autofocus, aperture ring with click switch, and compact size matching native lenses.',
    priceDisplay: 'Price on Request',
    isPriceOnRequest: true,
    availability: 'In Stock at Store',
    rating: 4.8,
    reviewCount: 34,
    badge: 'Best Value Pro',
    isFeatured: true,
    heroImage: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=1000&q=80'
    ],
    keySpecs: [
      { label: 'Mount Available', value: 'Sony E-Mount & Leica/Panasonic L-Mount' },
      { label: 'Aperture', value: 'Constant f/2.8 11-Blade Rounded Diaphragm' },
      { label: 'Motor', value: 'High-Response Linear Actuator (HLA)' },
      { label: 'Weight', value: '745g (Compact design)' }
    ],
    highlights: [
      'High resolving power compatible with 60MP+ sensors',
      'Dual AFL buttons programmable via camera menu',
      'High-speed autofocus with silent tracking for video'
    ],
    boxContents: ['Sigma Lens', 'Petal Lens Hood LH878-05', 'Front & Rear Caps', 'Carrying Case'],
    bestFor: ['Commercial Photography', 'Indie Filmmaking', 'Event Coverage'],
    experienceLevel: 'Intermediate'
  },

  // --- VIDEO & STABILIZATION ---
  {
    id: 'dji-rs3-pro',
    slug: 'dji-rs-3-pro-combo',
    name: 'DJI RS 3 Pro Combo Gimbal',
    brand: 'DJI',
    category: 'video',
    tagline: 'Carbon Fiber 3-Axis Stabilizer with LiDAR Focusing',
    description: 'Built for heavy cine setups up to 4.5kg payload. Extended carbon fiber axis arms, automated axis locks, 3rd-Gen RS stabilization algorithm, and seamless LiDAR autofocus integration for manual cine lenses.',
    priceDisplay: 'Price on Request',
    isPriceOnRequest: true,
    availability: 'In Stock at Store',
    rating: 4.9,
    reviewCount: 45,
    badge: 'Industry Standard',
    isFeatured: true,
    heroImage: 'https://images.unsplash.com/photo-1589873964470-663002994bb0?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1589873964470-663002994bb0?auto=format&fit=crop&w=1000&q=80'
    ],
    keySpecs: [
      { label: 'Tested Payload', value: '4.5 kg (10 lbs) for FX6/C70/RED' },
      { label: 'Material', value: 'Uncut Carbon Fiber Axis Arms' },
      { label: 'Display', value: '1.8-inch Full-Color OLED Touchscreen' },
      { label: 'Battery Life', value: 'Up to 12 Hours Runtime (Fast Charge)' },
      { label: 'Special Feature', value: 'Automated 1-Second Axis Locks' }
    ],
    highlights: [
      'SuperSmooth mode for demanding high-speed camera movements',
      'LiDAR focusing module support tracking up to 43,200 ranging points',
      'Wireless shutter control via Bluetooth'
    ],
    boxContents: [
      'DJI RS 3 Pro Gimbal',
      'BG30 Battery Grip',
      'Focus Motor (2022) & Rod Kit',
      'Ronin Image Transmitter (RavenEye)',
      'Briefcase Handle & Carrying Case',
      'Quick-Release Plates (Arca-Swiss/Manfrotto)'
    ],
    bestFor: ['Commercial Ad Shoots', 'Music Videos', 'Wedding Highlights', 'Car Rigs'],
    experienceLevel: 'Professional'
  },

  // --- AUDIO ---
  {
    id: 'rode-wireless-pro',
    slug: 'rode-wireless-pro-system',
    name: 'Røde Wireless PRO Dual-Channel System',
    brand: 'Røde',
    category: 'audio',
    tagline: '32-bit Float On-Board Recording & Timecode Generator',
    description: 'The most powerful compact dual wireless microphone system ever created. Features 32-bit float internal recording to prevent audio clipping, onboard timecode synchronization, GainAssist intelligent DSP, and 260m transmission.',
    priceDisplay: 'Price on Request',
    isPriceOnRequest: true,
    availability: 'In Stock at Store',
    rating: 5.0,
    reviewCount: 39,
    badge: 'Best Wireless Mic',
    isFeatured: true,
    heroImage: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=80'
    ],
    keySpecs: [
      { label: 'Transmission', value: 'Series IV 2.4GHz Digital (260m Range)' },
      { label: 'On-Board Storage', value: '32GB Memory per TX (40+ hours 32-bit audio)' },
      { label: 'Recording', value: '32-Bit Float Internal Recording' },
      { label: 'Timecode', value: 'SMPTE Timecode Generator Built-in' },
      { label: 'Battery', value: 'Smart Charge Case with 21 Hours Total' }
    ],
    highlights: [
      'Never clip an interview again: 32-bit float captures the quietest whisper to loudest shout',
      'Frame-accurate timecode sync in editing suites (DaVinci, Premiere, FCPX)',
      'Locking 3.5mm lavalier connectors for zero accidental disconnections'
    ],
    boxContents: [
      '2x Wireless PRO Transmitters & 1x Receiver',
      'Smart Charging Case',
      '2x Lavalier II Professional Microphones with Pop Filters',
      'MagClip GO Magnetic Mounts',
      'USB-C, Lightning, and 3.5mm TRS Cables'
    ],
    bestFor: ['Interviews', 'YouTube & Podcasts', 'Documentary', 'Wedding Vows'],
    experienceLevel: 'All Levels'
  },

  // --- LIGHTING ---
  {
    id: 'godox-sl100d-kit',
    slug: 'godox-sl100d-continuous-video-light',
    name: 'Godox SL100D Daylight LED Video Light',
    brand: 'Godox',
    category: 'lighting',
    tagline: '100W Daylight 5600K COB Studio Light',
    description: 'Compact 100W daylight-balanced COB LED light delivering 32,100 Lux at 1 meter with included reflector. Bowens mount versatility for attaching softboxes, beauty dishes, and lanterns.',
    priceDisplay: 'Price on Request',
    isPriceOnRequest: true,
    availability: 'In Stock at Store',
    rating: 4.8,
    reviewCount: 24,
    badge: 'Studio Essential',
    isFeatured: false,
    heroImage: 'https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?auto=format&fit=crop&w=1000&q=80'
    ],
    keySpecs: [
      { label: 'Output Power', value: '100 Watts (32,100 Lux @ 1m)' },
      { label: 'Color Temp', value: '5600K Daylight Balanced' },
      { label: 'Color Accuracy', value: 'CRI 96+ / TLCI 97+' },
      { label: 'Mount', value: 'Universal Bowens S-Type' },
      { label: 'App Control', value: 'Godox Light App via Bluetooth' }
    ],
    highlights: [
      '8 built-in lighting FX: Lightning, Flash, Conference, Paparazzi, TV, Broken Bulb',
      'Whisper-quiet smart cooling fan suitable for live mic audio environments',
      'Compact cube chassis easy to transport for on-location corporate shoots'
    ],
    boxContents: ['Godox SL100D Light Body', 'Standard Reflector', 'Protection Cover', 'Power Cord'],
    bestFor: ['YouTube Studio Sets', 'Live Streaming', 'Product Photography', 'Interview Key Light'],
    experienceLevel: 'Beginner'
  },
  {
    id: 'godox-ad200pro',
    slug: 'godox-ad200pro-pocket-flash',
    name: 'Godox AD200Pro TTL Pocket Flash Strobe',
    brand: 'Godox',
    category: 'lighting',
    tagline: '200Ws Interchangeable Head Portable Strobe',
    description: 'The wedding photographer’s holy grail. Combines the power of a 200Ws studio strobe in a pocketable battery-powered speedlight body with bare bulb and Fresnel flash heads.',
    priceDisplay: 'Price on Request',
    isPriceOnRequest: true,
    availability: 'In Stock at Store',
    rating: 4.9,
    reviewCount: 52,
    badge: 'Wedding Strobe',
    isFeatured: true,
    heroImage: 'https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?auto=format&fit=crop&w=1000&q=80'
    ],
    keySpecs: [
      { label: 'Power', value: '200Ws (1/256 to 1/1 in 0.1 stop steps)' },
      { label: 'Recycle Time', value: '0.01 to 1.8 Seconds' },
      { label: 'Full Power Flashes', value: '500 Flashes per Charge' },
      { label: 'Heads Included', value: 'Speedlight Fresnel Head & Bare Bulb Strobe Head' },
      { label: 'Wireless', value: 'Godox 2.4G X-System (Canon, Sony, Nikon, Fuji)' }
    ],
    highlights: [
      'High Speed Sync (HSS) up to 1/8000s for overpowering harsh sunlight',
      'Stable color mode holding temperature within ±100K across all power range',
      'Interchangeable Li-ion 14.4V / 2900mAh battery pack'
    ],
    boxContents: ['AD200Pro Strobe Body', 'Bare Bulb Flash Head', 'Speedlight Fresnel Head', 'Li-ion Battery', 'Charger', 'Carry Case'],
    bestFor: ['Outdoor Wedding Portraits', 'Event Coverage', 'Fashion Location Work'],
    experienceLevel: 'Intermediate'
  },

  // --- ACCESSORIES ---
  {
    id: 'manfrotto-befree-gt',
    slug: 'manfrotto-befree-gt-carbon-tripod',
    name: 'Manfrotto Befree GT XPRO Carbon Fiber Tripod',
    brand: 'Manfrotto',
    category: 'accessories',
    tagline: 'Professional 90° Column Carbon Travel Tripod',
    description: 'Italian engineered 100% carbon fiber travel tripod with an integrated 90° horizontal center column mechanism. Supports up to 10kg payload while folding down to just 43cm.',
    priceDisplay: 'Price on Request',
    isPriceOnRequest: true,
    availability: 'In Stock at Store',
    rating: 4.9,
    reviewCount: 19,
    badge: 'Carbon Fiber',
    isFeatured: false,
    heroImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80'
    ],
    keySpecs: [
      { label: 'Max Payload', value: '10 kg (22.05 lbs)' },
      { label: 'Material', value: '100% Carbon Fiber Leg Tubing' },
      { label: 'Max Height', value: '162 cm with Extended Center Column' },
      { label: 'Closed Length', value: '43 cm Compact Fold' },
      { label: 'Head Included', value: '496 Center Ball Head with Friction Control' }
    ],
    highlights: [
      'M-lock twist leg locking system for instant, effortless deployment',
      '90° column rotates horizontally for low-angle macro & overhead tabletop video',
      'Easy Link connector for mounting external LED lights or monitors'
    ],
    boxContents: ['Manfrotto Befree GT Carbon Tripod', 'MH496-BH Ball Head', '200PL-PRO Quick Release Plate', 'Padded Carry Bag'],
    bestFor: ['Landscape', 'Macro Photography', 'Travel Creators', 'Studio Tabletop'],
    experienceLevel: 'All Levels'
  },
  {
    id: 'sandisk-cfexpress-160gb',
    slug: 'sandisk-extreme-pro-cfexpress-type-a-160gb',
    name: 'SanDisk Extreme PRO CFexpress Type A 160GB',
    brand: 'SanDisk Pro',
    category: 'accessories',
    tagline: '800MB/s Read & 700MB/s Write for 4K 120p All-I',
    description: 'Engineered for Sony Alpha & FX cinema line cameras. Delivers sustained write speeds required for 4K 120fps All-Intra video recording and endless continuous uncompressed RAW burst shooting.',
    priceDisplay: 'Price on Request',
    isPriceOnRequest: true,
    availability: 'In Stock at Store',
    rating: 5.0,
    reviewCount: 48,
    badge: 'Pro Media',
    isFeatured: false,
    heroImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80'
    ],
    keySpecs: [
      { label: 'Form Factor', value: 'CFexpress Type A (Sony A7 IV, FX3, A7S III, A1)' },
      { label: 'Read Speed', value: 'Up to 800 MB/s' },
      { label: 'Write Speed', value: 'Up to 700 MB/s (VPG 200 Certified)' },
      { label: 'Durability', value: 'Shock, Vibration & Extreme Temperature Resistant' }
    ],
    highlights: [
      'Video Performance Guarantee 200 (VPG-200) ensures zero frame drops',
      'RescuePRO Deluxe data recovery software license included',
      'Lifetime limited manufacturer warranty'
    ],
    boxContents: ['SanDisk Extreme PRO CFexpress Type A 160GB Card', 'Protective Jewel Case'],
    bestFor: ['Cinematography', 'Fast Action Sports', 'High-Speed Wedding Sequences'],
    experienceLevel: 'All Levels'
  }
];
