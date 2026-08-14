import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { getDb, saveDb, resetDb } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.join(__dirname, '../dist');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve static production build from dist
app.use(express.static(distPath));

// Logger Middleware
app.use((req, res, next) => {
  if (req.url.startsWith('/api')) {
    console.log(`[API] ${req.method} ${req.url}`);
  }
  next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString(), app: 'ShopNexus API' });
});

// ==========================================
// AUTHENTICATION ROUTES (Email or Phone)
// ==========================================

// Login endpoint supporting Email OR Phone Number
app.post('/api/auth/login', (req, res) => {
  const { identifier, password, loginType, otp } = req.body;
  
  if (!identifier) {
    return res.status(400).json({ error: 'Email ID or Mobile Phone Number is required' });
  }

  const db = getDb();
  const cleanIdentifier = identifier.trim().toLowerCase();

  // Find user by email OR phone number
  const user = db.users.find(u => 
    u.email.toLowerCase() === cleanIdentifier || 
    u.phone.replace(/\s+/g, '') === cleanIdentifier.replace(/\s+/g, '')
  );

  if (!user) {
    return res.status(404).json({ error: 'No account found with this Email or Mobile Number. Please register.' });
  }

  // OTP login verification mode simulation
  if (loginType === 'otp') {
    if (!otp || otp !== '123456') { // Standard demo OTP code
      return res.status(400).json({ error: 'Invalid OTP code. For demo, use 123456' });
    }
  } else {
    // Password mode
    if (user.password !== password) {
      return res.status(401).json({ error: 'Incorrect password' });
    }
  }

  // Hide password in response
  const { password: _, ...userProfile } = user;

  res.json({
    message: 'Login successful',
    user: userProfile,
    token: `demo-jwt-token-${user.id}-${Date.now()}`
  });
});

// Registration endpoint supporting Email or Phone
app.post('/api/auth/register', (req, res) => {
  const { name, email, phone, password, role } = req.body;

  if (!name || (!email && !phone)) {
    return res.status(400).json({ error: 'Name and either Email or Phone Number are required' });
  }

  const db = getDb();
  
  const cleanEmail = email ? email.trim().toLowerCase() : '';
  const cleanPhone = phone ? phone.replace(/\s+/g, '') : '';

  // Check duplicates only if non-empty
  if (cleanEmail && db.users.some(u => u.email && u.email.trim().toLowerCase() === cleanEmail)) {
    return res.status(400).json({ error: 'An account with this Email already exists' });
  }
  if (cleanPhone && db.users.some(u => u.phone && u.phone.replace(/\s+/g, '') === cleanPhone)) {
    return res.status(400).json({ error: 'An account with this Mobile Number already exists' });
  }

  const newUser = {
    id: `usr_${Date.now()}`,
    name: name.trim(),
    email: cleanEmail || `user_${Date.now()}@mobile.store`,
    phone: phone ? phone.trim() : '',
    password: password || 'defaultpass',
    role: 'customer', // Strictly customer role for all public registrations
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
    createdAt: new Date().toISOString()
  };

  db.users.push(newUser);
  saveDb(db);

  const { password: _, ...userProfile } = newUser;
  res.status(201).json({
    message: 'Registration successful',
    user: userProfile,
    token: `demo-jwt-token-${newUser.id}-${Date.now()}`
  });
});

// Send OTP code simulation
app.post('/api/auth/send-otp', (req, res) => {
  const { identifier } = req.body;
  if (!identifier) {
    return res.status(400).json({ error: 'Email or Mobile phone number required' });
  }
  res.json({
    message: `OTP verification code sent to ${identifier}`,
    demoOtp: '123456'
  });
});

// ==========================================
// PRODUCT CATALOG ROUTES
// ==========================================

// Get all products with search, filter, and sort
app.get('/api/products', (req, res) => {
  const db = getDb();
  let products = [...db.products];

  const { category, search, sortBy, minPrice, maxPrice } = req.query;

  // Category filter
  if (category && category !== 'All') {
    products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  // Search filter
  if (search) {
    const q = search.toLowerCase();
    products = products.filter(p => 
      p.title.toLowerCase().includes(q) || 
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  // Price range filter
  if (minPrice) products = products.filter(p => p.price >= parseFloat(minPrice));
  if (maxPrice) products = products.filter(p => p.price <= parseFloat(maxPrice));

  // Sorting
  if (sortBy === 'price-low') {
    products.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    products.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    products.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'popular') {
    products.sort((a, b) => b.reviewCount - a.reviewCount);
  }

  res.json(products);
});

// Get single product
app.get('/api/products/:id', (req, res) => {
  const db = getDb();
  const product = db.products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// Admin: Create product
app.post('/api/products', (req, res) => {
  const { title, price, category, stock, description, image, badge } = req.body;
  if (!title || price === undefined || !category) {
    return res.status(400).json({ error: 'Title, price, and category are required' });
  }

  const db = getDb();
  const newProduct = {
    id: `prod_${Date.now()}`,
    title,
    price: parseFloat(price),
    originalPrice: parseFloat(price) * 1.2,
    category,
    rating: 5.0,
    reviewCount: 1,
    stock: parseInt(stock) || 10,
    featured: req.body.featured || false,
    badge: badge || 'New',
    image: image || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&auto=format&fit=crop&q=80',
    description: description || 'High quality product.',
    specs: req.body.specs || { 'Brand': 'ShopNexus Premium', 'Warranty': '1 Year' }
  };

  db.products.unshift(newProduct);
  saveDb(db);
  res.status(201).json(newProduct);
});

// Admin: Update product
app.put('/api/products/:id', (req, res) => {
  const db = getDb();
  const index = db.products.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Product not found' });

  db.products[index] = {
    ...db.products[index],
    ...req.body,
    price: req.body.price !== undefined ? parseFloat(req.body.price) : db.products[index].price,
    stock: req.body.stock !== undefined ? parseInt(req.body.stock) : db.products[index].stock
  };

  saveDb(db);
  res.json(db.products[index]);
});

// Admin: Delete product
app.delete('/api/products/:id', (req, res) => {
  const db = getDb();
  const index = db.products.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Product not found' });

  db.products.splice(index, 1);
  saveDb(db);
  res.json({ message: 'Product deleted successfully' });
});

// ==========================================
// ORDERS & CHECKOUT ROUTES
// ==========================================

// Get orders list (All orders for admin, or user orders for customer)
app.get('/api/orders', (req, res) => {
  const db = getDb();
  const { userId, role } = req.query;

  if (role === 'admin') {
    return res.json(db.orders);
  }

  if (userId) {
    const userOrders = db.orders.filter(o => o.userId === userId);
    return res.json(userOrders);
  }

  res.json(db.orders);
});

// Customer: Place order
app.post('/api/orders', (req, res) => {
  const { userId, customerName, customerEmail, customerPhone, items, subtotal, discount, shipping, tax, total, paymentMethod, shippingAddress } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'Order must contain at least one item' });
  }

  const db = getDb();
  const orderId = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;
  const now = new Date().toISOString();

  const newOrder = {
    id: orderId,
    userId: userId || 'usr_guest',
    customerName: customerName || 'Guest Shopper',
    customerEmail: customerEmail || 'guest@store.com',
    customerPhone: customerPhone || '',
    items,
    subtotal: parseFloat(subtotal || 0),
    discount: parseFloat(discount || 0),
    shipping: parseFloat(shipping || 0),
    tax: parseFloat(tax || 0),
    total: parseFloat(total || 0),
    paymentMethod: paymentMethod || 'Credit Card',
    paymentStatus: 'Paid',
    shippingAddress: shippingAddress || {
      fullName: customerName,
      addressLine: '123 Main St',
      city: 'Metropolis',
      state: 'NY',
      postalCode: '10001',
      country: 'USA'
    },
    status: 'Pending',
    timeline: [
      { status: 'Order Placed', timestamp: now, completed: true },
      { status: 'Processing', timestamp: now, completed: true },
      { status: 'Shipped', timestamp: null, completed: false },
      { status: 'Out for Delivery', timestamp: null, completed: false },
      { status: 'Delivered', timestamp: null, completed: false }
    ],
    createdAt: now
  };

  // Reduce product stock
  items.forEach(item => {
    const prod = db.products.find(p => p.id === item.id);
    if (prod) {
      prod.stock = Math.max(0, prod.stock - item.quantity);
    }
  });

  db.orders.unshift(newOrder);
  saveDb(db);

  res.status(201).json(newOrder);
});

// Admin: Update order status
app.patch('/api/orders/:id/status', (req, res) => {
  const { status } = req.body;
  if (!status) return res.status(400).json({ error: 'Status is required' });

  const db = getDb();
  const order = db.orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });

  order.status = status;
  const now = new Date().toISOString();

  // Update visual timeline statuses
  const statusHierarchy = ['Order Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
  const targetIdx = statusHierarchy.indexOf(status);

  if (targetIdx !== -1) {
    order.timeline.forEach((step, idx) => {
      if (idx <= targetIdx) {
        step.completed = true;
        if (!step.timestamp) step.timestamp = now;
      }
    });
  } else if (status === 'Cancelled') {
    order.timeline.push({ status: 'Cancelled', timestamp: now, completed: true });
  }

  saveDb(db);
  res.json(order);
});

// ==========================================
// ADMIN ANALYTICS ROUTE
// ==========================================

app.get('/api/analytics', (req, res) => {
  const db = getDb();
  
  const totalRevenue = db.orders.reduce((acc, o) => acc + (o.status !== 'Cancelled' ? o.total : 0), 0);
  const totalOrders = db.orders.length;
  const totalProducts = db.products.length;
  const totalUsers = db.users.length;

  const categoryBreakdown = {};
  db.products.forEach(p => {
    categoryBreakdown[p.category] = (categoryBreakdown[p.category] || 0) + 1;
  });

  res.json({
    totalRevenue: parseFloat(totalRevenue.toFixed(2)),
    totalOrders,
    totalProducts,
    totalUsers,
    categoryBreakdown,
    recentOrders: db.orders.slice(0, 5)
  });
});

// Database reset endpoint for demo review
app.post('/api/reset', (req, res) => {
  const resetData = resetDb();
  res.json({ message: 'Database reset to default seed data successfully', data: resetData });
});

// Fallback SPA route for non-API requests
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 ShopNexus Web App & REST API running on http://localhost:${PORT}`);
});
