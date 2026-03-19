const express = require("express");
const cors = require("cors");
const products = require("./data/products");

const app = express();

// 1. Enable CORS so Vercel is allowed to talk to this server
app.use(cors());
app.use(express.json());

// 2. Route to get all products 
app.get("/api/products", (req, res) => {
  res.json(products); 
});

// 3. Route to get unique categories
app.get("/api/categories", (req, res) => {
  const categories = [...new Set(products.map(p => p.category))]; 
  res.json(categories);
});

// 4. CRITICAL: Use process.env.PORT for Render
// This tells the server to listen to whatever port Render gives it.
const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend server running on port ${PORT}`);
});
