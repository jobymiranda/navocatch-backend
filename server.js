const express = require("express"); 
const cors = require("cors"); 
const products = require("./data/products"); 

const app = express(); 
app.use(cors()); 
app.use(express.json()); 

// Route to get all products 
app.get("/api/products", (req, res) => {
  res.json(products); 
});

// Route to get unique categories (Task 2) 
app.get("/api/categories", (req, res) => {
  const categories = [...new Set(products.map(p => p.category))]; 
  res.json(categories);
});

app.listen(5000, () => {
  console.log("Backend server running at http://localhost:5000"); 
});