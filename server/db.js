import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, 'database.json');

// Pre-seeded Initial Data with INR (₹) Pricing & Expanded Product Catalog
const initialSeed = {
  users: [
    {
      id: 'usr_1',
      name: 'Alex Johnson',
      email: 'customer@store.com',
      phone: '+919876543210',
      password: 'password123',
      role: 'customer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      createdAt: new Date().toISOString()
    },
    {
      id: 'usr_admin',
      name: 'Sarah Admin',
      email: 'admin@store.com',
      phone: '+919876543999',
      password: 'adminpassword',
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
      createdAt: new Date().toISOString()
    }
  ],
  products: [
    {
      id: 'prod_1',
      title: 'Aura Sound Pro Wireless ANC Headphones',
      price: 14999,
      originalPrice: 18999,
      category: 'Electronics',
      rating: 4.8,
      reviewCount: 124,
      stock: 45,
      featured: true,
      badge: 'Best Seller',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
      description: 'Immerse yourself in pure studio audio with adaptive ANC, 40-hour battery life, and ultra-soft memory foam earcups.',
      specs: {
        'Battery Life': '40 Hours',
        'Connectivity': 'Bluetooth 5.3',
        'Noise Cancellation': 'Active ANC with Ambient Mode',
        'Warranty': '1 Year Brand Warranty'
      }
    },
    {
      id: 'prod_2',
      title: 'Chronos Horizon Smartwatch Series X',
      price: 24999,
      originalPrice: 28999,
      category: 'Electronics',
      rating: 4.9,
      reviewCount: 98,
      stock: 18,
      featured: true,
      badge: 'Top Rated',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
      description: 'Track your health, ECG, GPS routes, and stay connected with a bright AMOLED Retina display and 50m water resistance.',
      specs: {
        'Display': '1.9" Always-On AMOLED',
        'Water Resistance': '50 Meters (5 ATM)',
        'Sensors': 'Heart Rate, SpO2, ECG, GPS',
        'Battery': 'Up to 7 Days'
      }
    },
    {
      id: 'prod_3',
      title: 'Urban Explorer Waterproof Travel Backpack',
      price: 3499,
      originalPrice: 4499,
      category: 'Fashion',
      rating: 4.6,
      reviewCount: 67,
      stock: 30,
      featured: false,
      badge: 'Sale',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80',
      description: 'Crafted from recycled water-resistant fabric with dedicated 16-inch laptop compartment, hidden anti-theft pockets, and ergonomic airflow padding.',
      specs: {
        'Capacity': '25 Liters',
        'Material': '100% Recycled Ballistic Nylon',
        'Laptop Compatibility': 'Up to 16-inch',
        'Warranty': 'Lifetime Guarantee'
      }
    },
    {
      id: 'prod_4',
      title: 'Minimalist Ceramic Pour-Over Coffee Maker Set',
      price: 2299,
      originalPrice: 2999,
      category: 'Home & Kitchen',
      rating: 4.7,
      reviewCount: 42,
      stock: 50,
      featured: false,
      badge: 'Trending',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80',
      description: 'Handcrafted ceramic pour-over dripper with double-wall glass carafe and heat-resistant wooden collar for barista-grade morning brews.',
      specs: {
        'Capacity': '800ml (4 Cups)',
        'Material': 'Matte Ceramic & Borosilicate Glass',
        'Includes': 'Dripper, Carafe, 50 Filters',
        'Dishwasher Safe': 'Yes'
      }
    },
    {
      id: 'prod_5',
      title: 'Ergonomic Executive Mesh Office Chair',
      price: 18499,
      originalPrice: 22999,
      category: 'Furniture',
      rating: 4.8,
      reviewCount: 156,
      stock: 12,
      featured: true,
      badge: 'Premium',
      image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?w=600&auto=format&fit=crop&q=80',
      description: '3D adjustable lumbar support, breathable Korean mesh backrest, 4D armrests, and synchronous tilt mechanism for all-day comfort.',
      specs: {
        'Max Weight': '150 kg',
        'Adjustability': 'Height, Lumbar, 4D Armrests, Recline',
        'Base': 'Heavy-duty Aluminum Alloy',
        'Warranty': '3 Years'
      }
    },
    {
      id: 'prod_6',
      title: 'Lumina RGB Mechanical Gaming Keyboard',
      price: 8999,
      originalPrice: 11999,
      category: 'Electronics',
      rating: 4.7,
      reviewCount: 84,
      stock: 25,
      featured: false,
      badge: 'Hot Item',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80',
      description: 'Hot-swappable tactile switches, per-key RGB lighting, solid aluminum top plate, and sound-dampening gasket mount for supreme typing acoustics.',
      specs: {
        'Switch Type': 'Hot-Swappable Custom Tactile',
        'Layout': '75% Compact',
        'Connectivity': 'Wireless 2.4GHz + BT 5.0 + USB-C',
        'RGB': '16.8 Million Colors'
      }
    },
    {
      id: 'prod_7',
      title: 'Quantum Ultra HD 4K Smart OLED TV 55"',
      price: 64999,
      originalPrice: 79999,
      category: 'Electronics',
      rating: 4.9,
      reviewCount: 210,
      stock: 15,
      featured: true,
      badge: 'Super Offer',
      image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&auto=format&fit=crop&q=80',
      description: 'Experience cinema visual fidelity with self-lit OLED pixels, 120Hz refresh rate, Dolby Vision IQ, and AI sound enhancement.',
      specs: {
        'Screen Size': '55 Inch OLED',
        'Resolution': '4K UHD (3840 x 2160)',
        'Refresh Rate': '120 Hz Native',
        'Smart OS': 'Google TV with Voice Remote'
      }
    },
    {
      id: 'prod_8',
      title: 'Barista Touch Espresso Machine with Milk Frother',
      price: 29999,
      originalPrice: 35999,
      category: 'Home & Kitchen',
      rating: 4.8,
      reviewCount: 89,
      stock: 20,
      featured: true,
      badge: 'Best Seller',
      image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600&auto=format&fit=crop&q=80',
      description: 'Italian 20-bar high pressure pump with automatic steam wand for silk micro-foam milk texturing and precise temperature control.',
      specs: {
        'Pump Pressure': '20 Bar',
        'Water Tank': '1.8L Removable',
        'Body': 'Brushed Stainless Steel',
        'Grinder': 'Built-in Conical Burr Grinder'
      }
    },
    {
      id: 'prod_9',
      title: 'Signature Genuine Italian Leather Wallet',
      price: 1999,
      originalPrice: 2999,
      category: 'Fashion',
      rating: 4.7,
      reviewCount: 115,
      stock: 60,
      featured: false,
      badge: 'Classic',
      image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format&fit=crop&q=80',
      description: 'Handcrafted full-grain leather bifold wallet featuring RFID blocking protection, 8 card slots, and dual currency compartments.',
      specs: {
        'Material': '100% Full-Grain Leather',
        'RFID Protection': 'Yes',
        'Card Slots': '8 Slots + 2 Cash Slots',
        'Dimensions': '11cm x 9cm'
      }
    },
    {
      id: 'prod_10',
      title: 'Nordic Wooden Tripod Floor Lamp',
      price: 5499,
      originalPrice: 7499,
      category: 'Furniture',
      rating: 4.6,
      reviewCount: 38,
      stock: 22,
      featured: false,
      badge: 'New Arrival',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80',
      description: 'Solid natural oak tripod legs with linen fabric drum shade, warm dimmable LED bulb included for cozy living room ambiance.',
      specs: {
        'Height': '155 cm',
        'Wood Finish': 'Natural Oak',
        'Shade': '100% Natural Linen',
        'Bulb Type': 'E27 Warm White LED Included'
      }
    },
    {
      id: 'prod_11',
      title: 'Smart Air Purifier HEPA 13 Filter',
      price: 11999,
      originalPrice: 14999,
      category: 'Home & Kitchen',
      rating: 4.8,
      reviewCount: 142,
      stock: 35,
      featured: true,
      badge: 'Healthy Living',
      image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&auto=format&fit=crop&q=80',
      description: 'True HEPA 13 filter captures 99.97% of airborne dust, pollen, pet dander, and odors with real-time PM2.5 AQI display and mobile app control.',
      specs: {
        'Coverage Area': 'Up to 500 sq ft',
        'Filter': 'True HEPA H13 + Activated Carbon',
        'Noise Level': 'Ultra-Quiet 22dB Sleep Mode',
        'App Control': 'WiFi Smartphone App'
      }
    },
    {
      id: 'prod_12',
      title: 'ProStream 4K Ultra HD Webcam',
      price: 6999,
      originalPrice: 8999,
      category: 'Electronics',
      rating: 4.7,
      reviewCount: 76,
      stock: 40,
      featured: false,
      badge: 'Top Rated',
      image: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=600&auto=format&fit=crop&q=80',
      description: 'Professional 4K Sony Sensor webcam with autofocus, dual omnidirectional noise-reducing microphones, and physical privacy shutter.',
      specs: {
        'Video Resolution': '4K @ 30FPS / 1080P @ 60FPS',
        'Field of View': '90° Wide Angle',
        'Microphones': 'Dual Noise-Cancelling',
        'Mount': 'Universal Clip + Tripod Thread'
      }
    },
    {
      id: 'prod_13',
      title: 'Classic Aviator Polarized Sunglasses',
      price: 2499,
      originalPrice: 3499,
      category: 'Fashion',
      rating: 4.9,
      reviewCount: 180,
      stock: 50,
      featured: false,
      badge: 'Best Seller',
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80',
      description: 'Ultra-lightweight titanium alloy frame with UV400 anti-glare TAC polarized lenses for crisp visual clarity and outdoor style.',
      specs: {
        'UV Protection': '100% UV400 Protection',
        'Lens Material': 'Tri-Acetate Cellulose (TAC)',
        'Frame': 'Lightweight Alloy',
        'Includes': 'Leather Hard Case & Microfiber Cloth'
      }
    },
    {
      id: 'prod_14',
      title: 'Chef Series Non-Stick Ceramic Cookware Set (10 Pcs)',
      price: 8499,
      originalPrice: 10999,
      category: 'Home & Kitchen',
      rating: 4.8,
      reviewCount: 95,
      stock: 25,
      featured: false,
      badge: 'Sale',
      image: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=600&auto=format&fit=crop&q=80',
      description: 'Toxin-free non-stick ceramic cookware set (PFOA/PTFE free) featuring forged aluminum body, induction stainless steel base, and stay-cool handles.',
      specs: {
        'Pieces': '10-Piece Complete Set',
        'Coating': 'Mineral Ceramic Non-Stick',
        'Induction Compatible': 'Yes (All Stovetops)',
        'Oven Safe': 'Up to 230°C (450°F)'
      }
    },
    {
      id: 'prod_15',
      title: 'Modern Minimalist Velvet Accent Armchair',
      price: 14999,
      originalPrice: 18999,
      category: 'Furniture',
      rating: 4.9,
      reviewCount: 52,
      stock: 14,
      featured: true,
      badge: 'Luxury',
      image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&auto=format&fit=crop&q=80',
      description: 'Plush stain-resistant velvet upholstery with high-density foam cushioning and sleek gold-plated stainless steel legs.',
      specs: {
        'Fabric': 'Stain-Resistant Performance Velvet',
        'Legs': 'Brushed Gold Stainless Steel',
        'Weight Capacity': '130 kg',
        'Assembly': 'Easy 10-Minute Setup'
      }
    },
    {
      id: 'prod_16',
      title: 'Ultra Fast Wireless Charging Power Bank 10,000mAh',
      price: 2999,
      originalPrice: 3999,
      category: 'Electronics',
      rating: 4.7,
      reviewCount: 165,
      stock: 75,
      featured: false,
      badge: 'Popular',
      image: 'https://images.unsplash.com/photo-1609592424074-b52973950efd?w=600&auto=format&fit=crop&q=80',
      description: 'Magnetic snap-on 15W wireless power bank with 22.5W USB-C PD fast charging port and built-in foldable kickstand.',
      specs: {
        'Capacity': '10,000 mAh',
        'Wireless Output': '15W Max Magnetic',
        'Wired Output': '22.5W Power Delivery (PD)',
        'Weight': '195g'
      }
    }
  ],
  orders: [
    {
      id: 'ORD-98421',
      userId: 'usr_1',
      customerName: 'Alex Johnson',
      customerEmail: 'customer@store.com',
      customerPhone: '+919876543210',
      items: [
        {
          id: 'prod_1',
          title: 'Aura Sound Pro Wireless ANC Headphones',
          price: 14999,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80'
        }
      ],
      subtotal: 14999,
      tax: 2700,
      shipping: 0,
      discount: 1000,
      total: 16699,
      paymentMethod: 'Credit Card',
      paymentStatus: 'Paid',
      shippingAddress: {
        fullName: 'Alex Johnson',
        addressLine: 'MG Road, Sector 14',
        city: 'Bengaluru',
        state: 'Karnataka',
        postalCode: '560001',
        country: 'India'
      },
      status: 'Shipped',
      timeline: [
        { status: 'Order Placed', timestamp: '2026-08-11T14:30:00Z', completed: true },
        { status: 'Processing', timestamp: '2026-08-11T16:00:00Z', completed: true },
        { status: 'Shipped', timestamp: '2026-08-12T09:15:00Z', completed: true },
        { status: 'Out for Delivery', timestamp: null, completed: false },
        { status: 'Delivered', timestamp: null, completed: false }
      ],
      createdAt: '2026-08-11T14:30:00Z'
    }
  ]
};

// Database helper functions
export function getDb() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(initialSeed, null, 2));
    return initialSeed;
  }
  try {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading db file, re-initializing:', err);
    fs.writeFileSync(DB_FILE, JSON.stringify(initialSeed, null, 2));
    return initialSeed;
  }
}

export function saveDb(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

export function resetDb() {
  fs.writeFileSync(DB_FILE, JSON.stringify(initialSeed, null, 2));
  return initialSeed;
}
