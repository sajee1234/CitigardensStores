import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'k-001',
    name: 'Home Garden Starter Kit (50 Plants)',
    category: 'kit',
    price: 4500,
    shortDescription: 'Complete DIY solution for small vegetable patches and flower beds.',
    description: 'The Home Garden Starter Kit is designed for beginners. It includes everything you need to water up to 50 plants efficiently. No tools required for installation.',
    features: [
      'Waters 50 plants simultaneously',
      'UV Stabilized materials for long life',
      'Connects to standard garden tap',
      'Includes hole punch and fittings'
    ],
    specs: {
      'Main Line': '16mm (15 meters)',
      'Feeder Line': '4mm (20 meters)',
      'Emitters': '50 pcs Adjustable',
      'Pressure': '0.5 - 2.5 bar'
    },
    image: 'https://picsum.photos/id/429/600/600',
    reviews: [
      { id: 'r1', user: 'Nimal P.', rating: 5, comment: 'Perfect for my rooftop chili garden.', date: '2023-10-15' },
      { id: 'r2', user: 'Sarah K.', rating: 4, comment: 'Easy to setup, but needed more instructions for the timer.', date: '2023-11-02' }
    ]
  },
  {
    id: 'k-002',
    name: 'Commercial Row Crop Kit (1 Acre)',
    category: 'kit',
    price: 85000,
    shortDescription: 'Professional grade drip tape system for large scale row crops.',
    description: 'Maximize your yield with our Commercial Row Crop Kit. Designed for flat terrain, this kit ensures uniform water distribution for crops like chili, brinjal, and maize.',
    features: [
      'High uniformity drip tape',
      'Includes Venturi fertilizer injector',
      'Disc filter included',
      'Expandable modular design'
    ],
    specs: {
      'Tape Thickness': '0.2mm (8 mil)',
      'Emitter Spacing': '30cm',
      'Flow Rate': '1.5 LPH per emitter',
      'Filtration': '120 Mesh'
    },
    image: 'https://picsum.photos/id/292/600/600',
    reviews: [
      { id: 'r3', user: 'Raja Farm', rating: 5, comment: 'Increased my yield by 30%. Highly recommended for dry zone farmers.', date: '2023-09-20' }
    ]
  },
  {
    id: 'c-001',
    name: 'Super B-DRIP Adjustable Emitter',
    category: 'component',
    price: 35,
    shortDescription: '0-70 LPH Adjustable flow rate for varying plant needs.',
    description: 'The Super B-DRIP allows you to control the water flow for each individual plant. Perfect for mixed gardens where some plants need more water than others. Easy to clean cap.',
    features: [
      'Flow Rate: 0-70 L/hr Adjustable',
      'Operating Pressure: 1.0 - 3.0 bar',
      'Material: Virgin Polypropylene',
      'Removable cap for cleaning'
    ],
    specs: {
      'Model': 'B-DRIP',
      'Connection': '4mm Barb',
      'Pattern': '8 Stream Umbrella',
      'Color': 'Black/Orange'
    },
    image: 'https://picsum.photos/id/250/600/600'
  },
  {
    id: 'c-002',
    name: 'Super LDPE Pipe 16mm (100m)',
    category: 'component',
    price: 6800,
    shortDescription: 'PN4 rated UV resistant main supply line.',
    description: 'Super Products LDPE pipe is the backbone of your system. Made from high-quality resins to withstand the tropical sun of Sri Lanka without cracking.',
    features: [
      'Diameter: 16mm OD',
      'Length: 100 meters',
      'UV Stabilized (Carbon Black)',
      'PN4 Pressure Rating'
    ],
    specs: {
      'Material': 'LDPE',
      'Wall Thickness': '1.2mm',
      'Standard': 'ISO 9001',
      'Warranty': '5 Years'
    },
    image: 'https://picsum.photos/id/200/600/600'
  },
  {
    id: 'c-003',
    name: 'Super IN-DRIP 4LPH (Pack of 50)',
    category: 'component',
    price: 950,
    shortDescription: 'Fixed flow button dripper for precise watering.',
    description: 'Non-adjustable, turbulent flow path dripper. Ensures exactly 4 liters per hour is delivered to every plant, making fertilizer calculations easy.',
    features: [
      'Flow Rate: 4 L/hr (Fixed)',
      'Pack Size: 50 Units',
      'Turbulent flow path resists clogging',
      'Ideal for pots and grow bags'
    ],
    specs: {
      'Model': 'IN-DRIP',
      'Outlet': 'Nipple',
      'Filtration': 'Required 120 Mesh',
      'Color': 'Black'
    },
    image: 'https://picsum.photos/id/191/600/600'
  },
  {
    id: 'c-004',
    name: 'Connectors & Start Pack (16mm)',
    category: 'component',
    price: 1500,
    shortDescription: 'Elbows, Tees, and End Caps for system layout.',
    description: 'High-quality Super Products fittings. Includes 10x Elbows, 10x Tees, 10x Figure-8 End Caps, and 10x Straight Joiners. Double barb design prevents leaks.',
    features: [
      '10x Elbows',
      '10x Tees',
      '10x End Caps (Figure-8)',
      '10x Straight Joiners'
    ],
    specs: {
      'Size': '16mm',
      'Material': 'POM/PP',
      'Type': 'Double Barb',
      'Pressure': 'Max 6 bar'
    },
    image: 'https://picsum.photos/id/191/600/600'
  },
  {
    id: 'ctl-001',
    name: 'Digital Water Timer',
    category: 'control',
    price: 6200,
    shortDescription: 'Automate your irrigation with 16 programmable cycles.',
    description: 'Never forget to water again. This battery-operated timer fits standard taps and allows for complex watering schedules to save water and time.',
    features: [
      'LCD Display',
      'Battery Operated (2x AAA)',
      'Rain delay function',
      'Low battery indicator'
    ],
    specs: {
      'Connection': '3/4 inch Female',
      'Max Pressure': '6 bar',
      'Waterproof': 'IPX5',
      'Duration': '1 min to 360 min'
    },
    image: 'https://picsum.photos/id/866/600/600',
    reviews: [
      { id: 'r4', user: 'Hotel Maintenance', rating: 4, comment: 'Good timer, battery lasts about 6 months.', date: '2023-08-12' }
    ]
  },
  {
    id: 'f-001',
    name: 'Venturi Fertilizer Injector',
    category: 'fertigation',
    price: 2800,
    shortDescription: 'Inject nutrients directly into your irrigation line.',
    description: 'The most efficient way to fertilize. Uses water pressure to suck fertilizer solution into the main line, delivering nutrients directly to the root zone.',
    features: [
      'No moving parts',
      'Chemical resistant',
      'Includes suction tube and strainer',
      'Bypass assembly compatible'
    ],
    specs: {
      'Size': '3/4 inch',
      'Flow Range': '0.65-2.42 m3/h',
      'Injection Rate': '9-92 L/h',
      'Material': 'Polypropylene'
    },
    image: 'https://picsum.photos/id/402/600/600'
  }
];