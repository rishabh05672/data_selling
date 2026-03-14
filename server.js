const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===================== MOCK DATA =====================

const datasets = [
  {
    id: 1,
    name: 'Global E-Commerce Transactions',
    category: 'ecommerce',
    description: 'Comprehensive dataset of 10M+ e-commerce transactions across 50 countries with customer demographics, product details, and purchase patterns.',
    shortDesc: '10M+ transactions across 50 countries',
    price: 299,
    originalPrice: 499,
    rating: 4.9,
    reviews: 342,
    records: '10M+',
    format: 'CSV, JSON, Parquet',
    updated: '2026-03-10',
    size: '2.3 GB',
    tags: ['e-commerce', 'transactions', 'global', 'demographics'],
    popular: true,
    featured: true,
    image: 'ecommerce'
  },
  {
    id: 2,
    name: 'Social Media Sentiment Analysis',
    category: 'social',
    description: 'Real-time sentiment analysis data from major social platforms including Twitter, Reddit, and Instagram with NLP-processed sentiment scores.',
    shortDesc: '50M+ posts with sentiment scores',
    price: 399,
    originalPrice: 599,
    rating: 4.8,
    reviews: 218,
    records: '50M+',
    format: 'JSON, CSV',
    updated: '2026-03-12',
    size: '5.1 GB',
    tags: ['social media', 'sentiment', 'NLP', 'real-time'],
    popular: true,
    featured: true,
    image: 'social'
  },
  {
    id: 3,
    name: 'Financial Market Data',
    category: 'finance',
    description: 'Historical and real-time financial market data covering stocks, forex, crypto with technical indicators and volume analysis.',
    shortDesc: 'Stocks, Forex & Crypto data with indicators',
    price: 599,
    originalPrice: 899,
    rating: 4.9,
    reviews: 567,
    records: '100M+',
    format: 'CSV, Parquet, API',
    updated: '2026-03-14',
    size: '12 GB',
    tags: ['finance', 'stocks', 'crypto', 'forex', 'real-time'],
    popular: true,
    featured: false,
    image: 'finance'
  },
  {
    id: 4,
    name: 'Healthcare Patient Records',
    category: 'healthcare',
    description: 'Anonymized healthcare records with diagnosis codes, treatment plans, and outcomes data from 500+ hospitals worldwide.',
    shortDesc: '5M+ anonymized patient records',
    price: 799,
    originalPrice: 1199,
    rating: 4.7,
    reviews: 156,
    records: '5M+',
    format: 'CSV, FHIR JSON',
    updated: '2026-03-08',
    size: '3.8 GB',
    tags: ['healthcare', 'medical', 'anonymized', 'HIPAA'],
    popular: false,
    featured: true,
    image: 'healthcare'
  },
  {
    id: 5,
    name: 'Weather & Climate Patterns',
    category: 'science',
    description: 'Comprehensive global weather data spanning 50 years with temperature, precipitation, wind patterns and extreme weather events.',
    shortDesc: '50 years of global climate data',
    price: 199,
    originalPrice: 349,
    rating: 4.6,
    reviews: 289,
    records: '200M+',
    format: 'NetCDF, CSV, JSON',
    updated: '2026-03-11',
    size: '18 GB',
    tags: ['weather', 'climate', 'environmental', 'historical'],
    popular: false,
    featured: false,
    image: 'weather'
  },
  {
    id: 6,
    name: 'Real Estate Market Intelligence',
    category: 'realestate',
    description: 'Property listings, price trends, neighborhood analytics, and market predictions for 100+ major cities globally.',
    shortDesc: '15M+ listings with market analytics',
    price: 449,
    originalPrice: 699,
    rating: 4.8,
    reviews: 198,
    records: '15M+',
    format: 'CSV, JSON, GeoJSON',
    updated: '2026-03-09',
    size: '4.5 GB',
    tags: ['real estate', 'property', 'market', 'predictions'],
    popular: true,
    featured: false,
    image: 'realestate'
  },
  {
    id: 7,
    name: 'IoT Sensor Data Collection',
    category: 'technology',
    description: 'Industrial IoT sensor readings from manufacturing plants — temperature, vibration, pressure, and anomaly detection labels.',
    shortDesc: '1B+ sensor readings with anomaly labels',
    price: 349,
    originalPrice: 549,
    rating: 4.5,
    reviews: 134,
    records: '1B+',
    format: 'Parquet, CSV',
    updated: '2026-03-07',
    size: '25 GB',
    tags: ['IoT', 'sensors', 'manufacturing', 'anomaly'],
    popular: false,
    featured: false,
    image: 'iot'
  },
  {
    id: 8,
    name: 'Consumer Behavior Analytics',
    category: 'marketing',
    description: 'Multi-channel consumer behavior data with purchase journeys, click streams, and conversion funnel analysis across retail sectors.',
    shortDesc: '20M+ consumer journeys mapped',
    price: 499,
    originalPrice: 749,
    rating: 4.7,
    reviews: 276,
    records: '20M+',
    format: 'JSON, CSV, BigQuery',
    updated: '2026-03-13',
    size: '7.2 GB',
    tags: ['marketing', 'consumer', 'behavior', 'analytics'],
    popular: true,
    featured: true,
    image: 'consumer'
  },
  {
    id: 9,
    name: 'Satellite Imagery Dataset',
    category: 'science',
    description: 'High-resolution satellite imagery with labeled land use classifications, urban growth patterns, and vegetation indices.',
    shortDesc: '500K+ labeled satellite images',
    price: 899,
    originalPrice: 1399,
    rating: 4.9,
    reviews: 89,
    records: '500K+',
    format: 'GeoTIFF, PNG, JSON',
    updated: '2026-03-06',
    size: '45 GB',
    tags: ['satellite', 'imagery', 'geospatial', 'classification'],
    popular: false,
    featured: false,
    image: 'satellite'
  }
];

const testimonials = [
  { name: 'Sarah Chen', role: 'Data Scientist at Google', text: 'DataVault has been a game-changer for our ML pipeline. The quality and freshness of their datasets is unmatched.', avatar: 'SC' },
  { name: 'James Rodriguez', role: 'CTO at FinTech Corp', text: 'We reduced our data acquisition costs by 60% using DataVault. Their financial datasets are incredibly detailed.', avatar: 'JR' },
  { name: 'Priya Sharma', role: 'AI Lead at Microsoft', text: 'The NLP datasets from DataVault helped us train models that outperform GPT-4 on domain-specific tasks.', avatar: 'PS' },
  { name: 'Alex Kim', role: 'Research Director at MIT', text: 'As a researcher, access to quality data is everything. DataVault delivers consistent, well-documented datasets.', avatar: 'AK' }
];

const pricingPlans = [
  {
    name: 'Starter',
    monthlyPrice: 49,
    annualPrice: 39,
    description: 'Perfect for individual researchers and small projects',
    features: ['5 Dataset Downloads/month', 'CSV & JSON formats', 'Basic API access', 'Email support', '7-day data refresh'],
    highlight: false
  },
  {
    name: 'Professional',
    monthlyPrice: 149,
    annualPrice: 119,
    description: 'Ideal for teams and growing businesses',
    features: ['25 Dataset Downloads/month', 'All formats including Parquet', 'Full API access', 'Priority support', 'Daily data refresh', 'Custom data filters', 'Team collaboration (5 seats)'],
    highlight: true
  },
  {
    name: 'Enterprise',
    monthlyPrice: 499,
    annualPrice: 399,
    description: 'For organizations with advanced data needs',
    features: ['Unlimited Downloads', 'All formats + BigQuery', 'Dedicated API endpoints', '24/7 Premium support', 'Real-time data refresh', 'Custom datasets on demand', 'Unlimited team seats', 'SLA guarantee', 'Data compliance reports'],
    highlight: false
  }
];

const team = [
  { name: 'David Park', role: 'CEO & Founder', bio: 'Former Google Data Engineer with 15+ years in data infrastructure.', avatar: 'DP' },
  { name: 'Maria Santos', role: 'CTO', bio: 'Ex-Amazon principal engineer specializing in large-scale data systems.', avatar: 'MS' },
  { name: 'Raj Patel', role: 'Head of Data', bio: 'PhD in Statistics from Stanford, passionate about data quality.', avatar: 'RP' },
  { name: 'Lisa Wang', role: 'VP of Product', bio: 'Product leader with expertise in data marketplace platforms.', avatar: 'LW' }
];

// ===================== ROUTES =====================

// Home
app.get('/', (req, res) => {
  const featuredDatasets = datasets.filter(d => d.featured || d.popular).slice(0, 4);
  res.render('pages/home', { 
    page: 'home', 
    datasets: featuredDatasets, 
    testimonials,
    title: 'DataVault — Premium Data Marketplace'
  });
});

// Datasets
app.get('/datasets', (req, res) => {
  const { category, search, sort } = req.query;
  let filtered = [...datasets];
  
  if (category && category !== 'all') {
    filtered = filtered.filter(d => d.category === category);
  }
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(d => 
      d.name.toLowerCase().includes(q) || 
      d.description.toLowerCase().includes(q) ||
      d.tags.some(t => t.toLowerCase().includes(q))
    );
  }
  if (sort === 'price-low') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'price-high') filtered.sort((a, b) => b.price - a.price);
  if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
  if (sort === 'popular') filtered.sort((a, b) => b.reviews - a.reviews);

  const categories = [...new Set(datasets.map(d => d.category))];
  res.render('pages/datasets', { 
    page: 'datasets', 
    datasets: filtered, 
    categories, 
    currentCategory: category || 'all',
    currentSort: sort || 'popular',
    searchQuery: search || '',
    title: 'Browse Datasets — DataVault'
  });
});

// Dataset Detail
app.get('/dataset/:id', (req, res) => {
  const dataset = datasets.find(d => d.id === parseInt(req.params.id));
  if (!dataset) return res.status(404).send('Dataset not found');
  const related = datasets.filter(d => d.category === dataset.category && d.id !== dataset.id).slice(0, 3);
  res.render('pages/dataset-detail', { 
    page: 'datasets', 
    dataset, 
    related,
    title: `${dataset.name} — DataVault`
  });
});

// Pricing
app.get('/pricing', (req, res) => {
  res.render('pages/pricing', { 
    page: 'pricing', 
    plans: pricingPlans,
    title: 'Pricing Plans — DataVault'
  });
});

// Cart
app.get('/cart', (req, res) => {
  res.render('pages/cart', { 
    page: 'cart', 
    datasets,
    title: 'Shopping Cart — DataVault'
  });
});

// About
app.get('/about', (req, res) => {
  res.render('pages/about', { 
    page: 'about', 
    team,
    title: 'About Us — DataVault'
  });
});

// Contact
app.get('/contact', (req, res) => {
  res.render('pages/contact', { 
    page: 'contact',
    title: 'Contact Us — DataVault'
  });
});

// Login
app.get('/login', (req, res) => {
  res.render('pages/login', { 
    page: 'login',
    title: 'Login — DataVault'
  });
});

// Register
app.get('/register', (req, res) => {
  res.render('pages/register', { 
    page: 'register',
    title: 'Register — DataVault'
  });
});

// API: Contact form
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  console.log('Contact form submitted:', { name, email, subject, message });
  res.json({ success: true, message: 'Thank you! Your message has been sent.' });
});

// API: Newsletter
app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;
  console.log('Newsletter signup:', email);
  res.json({ success: true, message: 'You have been subscribed to our newsletter!' });
});

// API: Get dataset by ID (for cart)
app.get('/api/dataset/:id', (req, res) => {
  const dataset = datasets.find(d => d.id === parseInt(req.params.id));
  if (!dataset) return res.status(404).json({ error: 'Dataset not found' });
  res.json(dataset);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 DataVault server running at http://localhost:${PORT}`);
});
