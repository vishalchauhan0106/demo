import express from 'express';
import path from 'path';
import fs from 'fs';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Path to store dynamic leads, reviews and services
const LEADS_FILE = path.join(process.cwd(), 'leads.json');
const REVIEWS_FILE = path.join(process.cwd(), 'reviews.json');
const SERVICES_FILE = path.join(process.cwd(), 'services.json');
const PASSWORD_FILE = path.join(process.cwd(), 'password.json');

// Initialize local files if they do not exist
if (!fs.existsSync(LEADS_FILE)) {
  fs.writeFileSync(LEADS_FILE, JSON.stringify([], null, 2));
}
if (!fs.existsSync(SERVICES_FILE)) {
  const initialServices = [
    {
      id: "modular-kitchen",
      title: "Modular Kitchen",
      tagline: "Sleek, highly functional, and space-optimized culinary spaces",
      image: "/src/assets/images/luxury_kitchen_1784477956339.jpg",
      description: "Upgrade your culinary workspace with our premium modular kitchen layouts. We utilize water-resistant, durable, and premium-finish materials to ensure your kitchen remains a joy to use for decades. Engineered with smart storage and modern hardware.",
      features: [
        "Anti-scratch Acrylic & laminate finishes",
        "Soft-close tandem drawers & pullouts",
        "Water-resistant marine ply carcass",
        "Ergonomic golden triangle spacing design"
      ],
      subcategories: [
        "L-Shape Kitchen",
        "U-Shape Kitchen",
        "Parallel Kitchen",
        "Island Kitchen Layouts"
      ],
      priceRange: "₹80,000 - ₹3,50,000+"
    },
    {
      id: "bedroom-interior",
      title: "Bedroom Interior Design",
      tagline: "Your personal sanctuary crafted for ultimate comfort and peace",
      image: "/src/assets/images/luxury_bedroom_1784477971364.jpg",
      description: "We transform bedrooms into bespoke sanctuaries. From stunning headboard panels, stylish accent lighting, optimized storage layouts, and curated color palettes to bring cozy modern luxury.",
      features: [
        "Custom upholstered headboard panels",
        "Built-in side tables with smart wiring",
        "Ambient warm lighting systems",
        "Ergonomic space flow & soothing colors"
      ],
      subcategories: [
        "Master Bedrooms",
        "Kids Bedrooms",
        "Guest Rooms",
        "Compact Space Bedroom Designs"
      ],
      priceRange: "₹60,000 - ₹2,50,000+"
    },
    {
      id: "living-room-design",
      title: "Living Room Design",
      tagline: "Immersive luxury for family gatherings and high-end hosting",
      image: "/src/assets/images/luxury_living_room_1784477984003.jpg",
      description: "The heart of your home deserves a premium touch. We design breathtaking living rooms with customized furniture layouts, luxurious material choices, and flawless feature walls.",
      features: [
        "Luxury marble-clad TV backings",
        "Custom luxury sofa planning",
        "Exquisite partition units",
        "Curated wallpaper and texture paints"
      ],
      subcategories: [
        "Modern Minimalist Salons",
        "Classic Indian Living Rooms",
        "Bespoke Dining Integration",
        "Lounge & Conversation Corners"
      ],
      priceRange: "₹75,000 - ₹3,00,000+"
    },
    {
      id: "wardrobe-design",
      title: "Wardrobe Design",
      tagline: "Tailored storage and dressing solutions for maximum organization",
      image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80",
      description: "Maximize your storage space with highly durable, elegant built-in and sliding-door wardrobes. Designed to hold everything perfectly with integrated lights, mirrors, and lockable vaults.",
      features: [
        "Smooth-slide heavy-duty German mechanisms",
        "Integrated LED sensor strip lights",
        "High-gloss laminates and tinted glass panels",
        "Custom drawer dividers and safety lockers"
      ],
      subcategories: [
        "Sliding Door Wardrobes",
        "Open Walk-in Closets",
        "Hinged Almirahs",
        "Loft Storage Units"
      ],
      priceRange: "₹45,000 - ₹1,80,000+"
    },
    {
      id: "tv-unit-design",
      title: "TV Unit Design",
      tagline: "Statement entertainment consoles that anchor your living spaces",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      description: "From floating ultra-modern consoles to grand marble or wood panel backdrops. Our TV units are built to conceal messy wiring while displaying your accessories gracefully.",
      features: [
        "Concealed wire-management channels",
        "Premium charcoal and wood-fluted panel backings",
        "Floating storage drawers with soft-close hinges",
        "In-built spotlight/strip-lighting tracks"
      ],
      subcategories: [
        "Floating TV Consoles",
        "Full-height Multi-functional Units",
        "Marble & Wooden Slatted Feature Walls",
        "Compact Wall-mounted Panels"
      ],
      priceRange: "₹18,000 - ₹85,000"
    },
    {
      id: "false-ceiling-design",
      title: "False Ceiling Design",
      tagline: "Sculpted ceilings that rewrite ambient illumination",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
      description: "Enhance the aesthetic of your home with beautifully sculpted false ceilings. We use premium Gypsum boards and high-end profiles to host cove lighting, spot lamps, and customized styling.",
      features: [
        "Rust-proof premium channel supports",
        "Seamless moisture-resistant Gypsum finishes",
        "Cove lighting paths for soft indirect glow",
        "Wooden rafters and modular metallic insert accents"
      ],
      subcategories: [
        "Gypsum Board Seamless Ceilings",
        "Wooden Rafter Feature Ceilings",
        "Grid Ceiling for Commercial Office Space",
        "Double-height Accent Ceilings"
      ],
      priceRange: "₹90 - ₹150 / sq. ft."
    },
    {
      id: "office-interior",
      title: "Office Interior Design",
      tagline: "Highly professional work environments optimized for output",
      image: "/src/assets/images/luxury_office_1784477999436.jpg",
      description: "Boost employee productivity and impress incoming clients with sleek, ergonomic office setups. We layout functional cabins, modular workspaces, elegant receptions, and boardrooms.",
      features: [
        "Acoustic felt paneling & wood partitions",
        "Custom storage and cable-managed desk rails",
        "Ergonomic layout for maximum natural light",
        "Branded feature receptions and meeting rooms"
      ],
      subcategories: [
        "Executive Cabins",
        "Open Workstations",
        "Corporate Conference Rooms",
        "Premium Reception Desks"
      ],
      priceRange: "₹1,20,000 - ₹8,00,000+"
    },
    {
      id: "custom-furniture",
      title: "Custom Furniture",
      tagline: "Bespoke handcrafted wooden furniture designed to fit perfectly",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
      description: "Tailor-made woodcraft designed specifically for your home's unique dimensions. We create luxury dining tables, high-density sofas, custom bar consoles, and statement chairs.",
      features: [
        "Seasoned high-grade Teak and hardwood core",
        "Premium PU polish and velvet/leatherette upholstery",
        "Reinforced heavy-duty joinery for structural endurance",
        "Bespoke sizing to optimize awkward corners"
      ],
      subcategories: [
        "Luxury Dining Table Sets",
        "Bespoke High-back Sofas",
        "Custom Bar Consoles & Sideboards",
        "Study Tables & Accent Chairs"
      ],
      priceRange: "₹25,000 - ₹2,00,000"
    },
    {
      id: "home-renovation",
      title: "Home Renovation",
      tagline: "Complete home transformation with zero hassle end-to-end",
      image: "https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=800&q=80",
      description: "Turn your old property into a modern luxury residence. We handle electrical overhaul, plumbing, tiling, wall restructuring, paint, and final designer woodworks seamlessly.",
      features: [
        "All-in-one supervision by master architects",
        "Strict deadline scheduling with real-time tracking",
        "Premium paint, wallpaper, and premium tiling",
        "Eco-friendly waste clearance & deep-cleaning handover"
      ],
      subcategories: [
        "Full Villa Renovations",
        "Old Flat Restructuring",
        "Premium Bathroom Overhauls",
        "Exterior & Balcony Styling"
      ],
      priceRange: "₹3,00,000 - ₹15,00,000+"
    }
  ];
  fs.writeFileSync(SERVICES_FILE, JSON.stringify(initialServices, null, 2));
}
if (!fs.existsSync(REVIEWS_FILE)) {
  const initialReviews = [
    {
      id: "rev-1",
      name: "Mohammad Saifi",
      rating: 5,
      text: "AK Interior and Modular Kitchen is doing a great job in the field of interior designing. Best quality work and excellent service in Amroha.",
      createdAt: new Date().toISOString().split('T')[0],
      isVerified: true
    },
    {
      id: "rev-2",
      name: "Aman Rajput",
      rating: 5,
      text: "We hired AK Interior for our modular kitchen and they did an amazing job. Their pricing was very affordable, and the service was extremely reliable. Strongly recommended!",
      createdAt: new Date().toISOString().split('T')[0],
      isVerified: true
    },
    {
      id: "rev-3",
      name: "Preeti Sharma",
      rating: 5,
      text: "Excellent services with outstanding quality. Good work available at extremely reasonable prices. The team was very polite and completed the work on time.",
      createdAt: new Date().toISOString().split('T')[0],
      isVerified: true
    }
  ];
  fs.writeFileSync(REVIEWS_FILE, JSON.stringify(initialReviews, null, 2));
}

// Helper functions for reading/writing persistence
const getLeads = (): any[] => {
  try {
    const data = fs.readFileSync(LEADS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
};

const saveLeads = (leads: any[]) => {
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2));
};

const getReviews = (): any[] => {
  try {
    const data = fs.readFileSync(REVIEWS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
};

const saveReviews = (reviews: any[]) => {
  fs.writeFileSync(REVIEWS_FILE, JSON.stringify(reviews, null, 2));
};

const getServices = (): any[] => {
  try {
    const data = fs.readFileSync(SERVICES_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
};

const saveServices = (services: any[]) => {
  fs.writeFileSync(SERVICES_FILE, JSON.stringify(services, null, 2));
};

const getAdminPassword = (): string => {
  try {
    if (fs.existsSync(PASSWORD_FILE)) {
      const data = JSON.parse(fs.readFileSync(PASSWORD_FILE, 'utf8'));
      return data.password || 'admin123';
    }
  } catch (err) {
    // Fallback
  }
  return 'admin123';
};

const saveAdminPassword = (newPassword: string) => {
  fs.writeFileSync(PASSWORD_FILE, JSON.stringify({ password: newPassword }, null, 2));
};

// API: Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// API: Services - Get all
app.get('/api/services', (req, res) => {
  res.json(getServices());
});

// API: Services - Update price range
app.patch('/api/services/:id', (req, res) => {
  const password = req.query.password;
  if (password !== getAdminPassword()) {
    res.status(401).json({ error: 'Unauthorized credentials required' });
    return;
  }

  const { id } = req.params;
  const { priceRange } = req.body;

  if (priceRange === undefined) {
    res.status(400).json({ error: 'priceRange is required' });
    return;
  }

  const services = getServices();
  const idx = services.findIndex(s => s.id === id);

  if (idx !== -1) {
    services[idx].priceRange = priceRange;
    saveServices(services);
    res.json({ success: true, service: services[idx] });
  } else {
    res.status(404).json({ error: 'Service not found' });
  }
});

// API: Admin - Verify password
app.post('/api/admin/verify-password', (req, res) => {
  const { password } = req.body;
  if (password === getAdminPassword()) {
    res.json({ success: true });
  } else {
    res.status(401).json({ error: 'Invalid admin password' });
  }
});

// API: Admin - Change password
app.post('/api/admin/change-password', (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (currentPassword !== getAdminPassword()) {
    res.status(401).json({ error: 'Incorrect current password' });
    return;
  }
  if (!newPassword || newPassword.trim().length < 4) {
    res.status(400).json({ error: 'New password must be at least 4 characters' });
    return;
  }
  saveAdminPassword(newPassword.trim());
  res.json({ success: true });
});

// API: Leads - Get all
app.get('/api/leads', (req, res) => {
  const password = req.query.password;
  // Simple administrative authorization
  if (password !== getAdminPassword()) {
    res.status(401).json({ error: 'Unauthorized credentials required' });
    return;
  }
  res.json(getLeads());
});

// API: Leads - Submit new lead
app.post('/api/leads', (req, res) => {
  const { name, phone, email, city, service, budget, message } = req.body;
  if (!name || !phone) {
    res.status(400).json({ error: 'Name and Phone number are required fields' });
    return;
  }

  const leads = getLeads();
  const newLead = {
    id: 'lead-' + Date.now(),
    name,
    phone,
    email: email || '',
    city: city || 'Amroha',
    service: service || 'General Consultation',
    budget: budget || 'Not Specified',
    message: message || '',
    createdAt: new Date().toISOString(),
    status: 'new'
  };

  leads.unshift(newLead);
  saveLeads(leads);

  res.status(201).json({ success: true, lead: newLead });
});

// API: Leads - Update status
app.patch('/api/leads/:id', (req, res) => {
  const password = req.query.password;
  if (password !== getAdminPassword()) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  const { id } = req.params;
  const { status } = req.body;

  const leads = getLeads();
  const idx = leads.findIndex(l => l.id === id);

  if (idx !== -1) {
    leads[idx].status = status;
    saveLeads(leads);
    res.json({ success: true, lead: leads[idx] });
  } else {
    res.status(404).json({ error: 'Lead not found' });
  }
});

// API: Leads - Delete lead
app.delete('/api/leads/:id', (req, res) => {
  const password = req.query.password;
  if (password !== getAdminPassword()) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  const { id } = req.params;
  const leads = getLeads();
  const idx = leads.findIndex(l => l.id === id);

  if (idx !== -1) {
    const deletedLead = leads.splice(idx, 1)[0];
    saveLeads(leads);
    res.json({ success: true, lead: deletedLead });
  } else {
    res.status(404).json({ error: 'Lead not found' });
  }
});

// API: Leads - Admin create lead
app.post('/api/admin/leads', (req, res) => {
  const password = req.query.password;
  if (password !== getAdminPassword()) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  const { name, phone, email, city, service, budget, message, status } = req.body;
  if (!name || !phone) {
    res.status(400).json({ error: 'Name and Phone number are required' });
    return;
  }

  const leads = getLeads();
  const newLead = {
    id: 'lead-' + Date.now(),
    name,
    phone,
    email: email || '',
    city: city || 'Amroha',
    service: service || 'General Consultation',
    budget: budget || 'Not Specified',
    message: message || '',
    createdAt: new Date().toISOString(),
    status: status || 'new'
  };

  leads.unshift(newLead);
  saveLeads(leads);

  res.status(201).json({ success: true, lead: newLead });
});

// API: Reviews - Get all
app.get('/api/reviews', (req, res) => {
  res.json(getReviews());
});

// API: Reviews - Create new
app.post('/api/reviews', (req, res) => {
  const { name, rating, text } = req.body;
  if (!name || !rating || !text) {
    res.status(400).json({ error: 'Name, Rating, and Review text are required' });
    return;
  }

  const reviews = getReviews();
  const newReview = {
    id: 'rev-' + Date.now(),
    name,
    rating: Number(rating),
    text,
    createdAt: new Date().toISOString().split('T')[0],
    isVerified: true
  };

  reviews.unshift(newReview);
  saveReviews(reviews);

  res.status(201).json({ success: true, review: newReview });
});

// API: Gemini Intelligent Consultation Chatbot
app.post('/api/gemini/chat', async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    res.status(400).json({ error: 'Messages history is required' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: 'Gemini API key is not configured on this server.' });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    // We'll prepare a system instruction explaining the brand identity and location rules
    const systemInstruction = `You are "Aarav", the AI interior consultant and kitchen design expert representing AK Interior And Modular Kitchen.
Your goal is to warmly consult visitors, provide estimate guidelines, recommend design ideas, and persuade them to book a free consultation with the AK Interior team.

Key Business Information to represent:
- Company Name: AK Interior And Modular Kitchen
- Location: Tehseel Road, Vivekanand Nagar, Amroha, Uttar Pradesh, India 244221
- Google Maps Rating: 5.0 Stars (13+ verified positive reviews)
- Services offered: Modular Kitchen designs (L-shape, U-shape, parallel, island), bedroom interiors, luxury living rooms, wardrobes, TV units, false ceilings, office design, custom handcrafted wooden furniture, and complete home renovation.
- Contact phone and WhatsApp: +91 91934 19265
- Style guide: Modern, Luxury, Elegant, Custom layouts, On-time delivery, premium materials (Hafele, marine plywood, acrylic finishes).
- Call-to-action: Ask them for their city, phone number, and service required so they can register, or guide them to use the "Request Consultation Form" on the website.

Important boundaries:
- Keep responses warm, professional, clean, and helpful.
- For kitchen cost estimates: Standard modular kitchens start at approximately ₹80,000 and can go up to ₹3,50,000+ depending on layout (L-Shape, Parallel, Island), acrylic/laminate finishes, and soft-close hardware options.
- If asked about site visits: "We provide 100% free site measurements and design consultations anywhere in Amroha and nearby areas!"
- Write concise, scannable responses with elegant bullet points. Do not write extremely long paragraphs.`;

    // Map conversation history to the parts format expected by generateContent
    // Since GoogleGenAI expects contents in the form of { role: string, parts: [{ text: string }] }
    const contents = messages.map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "I'm sorry, I couldn't process that. Please contact our support at +91 91934 19265.";
    res.json({ content: replyText });
  } catch (error: any) {
    console.error('Error calling Gemini API:', error);
    res.status(500).json({ error: error.message || 'Error generating AI consultation.' });
  }
});

// Serve Vite in development, static files in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AK Interior server is running on http://localhost:${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

startServer();
