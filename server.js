import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Load products database
const productsFilePath = path.join(__dirname, 'products.json');

const loadProducts = () => {
  try {
    const fileData = fs.readFileSync(productsFilePath, 'utf8');
    const rawProducts = JSON.parse(fileData);
    return rawProducts.map((p, index) => ({
      ...p,
      featured: p.featured !== undefined ? p.featured : (index % 3 === 0 || p.isNew === true)
    }));
  } catch (error) {
    console.error("Error reading products.json database:", error);
    return [];
  }
};

let products = loadProducts();
console.log(`Successfully loaded ${products.length} products with featured tags from products.json`);

// 1. GET /api/products - Supports filtering, search, and sorting on the backend
app.get('/api/products', (req, res) => {
  const { category, search, size, color, rating, sort, featured, limit, page } = req.query;
  products = loadProducts();
  let results = [...products];

  // Apply Featured Filter
  if (featured === 'true') {
    results = results.filter((p) => p.featured);
  }

  // Apply Category Filter
  if (category && category !== 'All') {
    if (category.toLowerCase() === 'sale') {
      results = results.filter((p) => p.isSale);
    } else {
      results = results.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }
  }

  // Apply Search Query Filter
  if (search) {
    const query = search.toLowerCase().trim();
    results = results.filter(
      (p) => p.title.toLowerCase().includes(query) || p.description.toLowerCase().includes(query)
    );
  }

  // Apply Size Filter
  if (size && size !== 'All') {
    results = results.filter((p) => p.sizes.includes(size));
  }

  // Apply Color Filter
  if (color && color !== 'All') {
    results = results.filter((p) =>
      p.colors.some((c) => c.name.toLowerCase() === color.toLowerCase())
    );
  }

  // Apply Minimum Rating Filter
  if (rating) {
    const minRate = parseFloat(rating);
    if (!isNaN(minRate)) {
      results = results.filter((p) => p.rating.rate >= minRate);
    }
  }

  // Apply Sorting
  if (sort) {
    if (sort === 'price-low') {
      results.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
      results.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      results.sort((a, b) => b.rating.rate - a.rating.rate);
    } else {
      // 'newest' default
      results.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }
  }

  // Apply Limit and Pagination
  if (limit) {
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 8;
    const startIndex = (pageNum - 1) * limitNum;
    results = results.slice(startIndex, startIndex + limitNum);
  }

  res.json(results);
});

// 2. GET /api/products/:id - Serves details of a single product
app.get('/api/products/:id', (req, res) => {
  products = loadProducts();
  const productId = parseInt(req.params.id);
  const product = products.find((p) => p.id === productId);

  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: `Product with ID ${productId} not found` });
  }
});

// 3. POST /api/orders - Receives shipping and itemized order data
app.post('/api/orders', (req, res) => {
  const { shippingAddress, items, total } = req.body;

  if (!shippingAddress || !items || !total) {
    return res.status(400).json({ error: 'Missing required order details (address, items, or total).' });
  }

  // Generate Order Transaction Log details
  const orderId = 'LXS-' + Math.floor(10000000 + Math.random() * 90000000);
  const newOrder = {
    orderId,
    shippingAddress,
    items: items.map(item => ({
      id: item.id,
      title: item.title,
      quantity: item.quantity,
      size: item.selectedSize,
      color: item.selectedColor,
      price: item.price
    })),
    total,
    timestamp: new Date().toISOString()
  };

  // Log order in terminal logs (to act as mock order database entry)
  console.log(`\n======================================================`);
  console.log(`[ORDER RECEIVED] ID: ${orderId}`);
  console.log(`Date: ${newOrder.timestamp}`);
  console.log(`Customer: ${shippingAddress.firstName} ${shippingAddress.lastName} (${shippingAddress.email})`);
  console.log(`Address: ${shippingAddress.address}, ${shippingAddress.city}, ${shippingAddress.zipCode}`);
  console.log(`Items count: ${newOrder.items.reduce((acc, it) => acc + it.quantity, 0)} items`);
  console.log(`Total payment: $${total.toFixed(2)}`);
  console.log(`======================================================\n`);

  res.status(201).json({
    message: 'Order registered successfully on backend.',
    orderId,
    timestamp: newOrder.timestamp
  });
});

app.listen(PORT, () => {
  console.log(`Luxe Store Express API is running on http://localhost:${PORT}`);
});
