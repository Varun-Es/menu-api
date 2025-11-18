// server.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

const menu = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Main Course",
    price: 350,
    isVegetarian: true,
    description: "Classic pizza with tomato, fresh basil and mozzarella."
  },
  {
    id: 2,
    name: "Butter Chicken",
    category: "Main Course",
    price: 420,
    isVegetarian: false,
    description: "Creamy tomato-based curry with tender chicken pieces."
  },
  {
    id: 3,
    name: "Paneer Tikka",
    category: "Appetizer",
    price: 220,
    isVegetarian: true,
    description: "Char-grilled marinated paneer with capsicum and onion."
  },
  {
    id: 4,
    name: "Fish Fry",
    category: "Appetizer",
    price: 260,
    isVegetarian: false,
    description: "Crispy spiced fish fillet served with lemon wedges."
  },
  {
    id: 5,
    name: "Gulab Jamun",
    category: "Dessert",
    price: 120,
    isVegetarian: true,
    description: "Soft milk-solid dumplings soaked in rose-scented syrup."
  },
  {
    id: 6,
    name: "Masala Chai",
    category: "Beverage",
    price: 60,
    isVegetarian: true,
    description: "Traditional Indian spiced tea brewed with milk."
  },
  {
    id: 7,
    name: "Chicken Biryani",
    category: "Main Course",
    price: 380,
    isVegetarian: false,
    description: "Aromatic basmati rice layered with spiced chicken and fried onions."
  }
];

app.get('/menu', (req, res) => {
  res.json(menu);
});

app.get('/menu/vegetarian', (req, res) => {
  const vegItems = menu.filter(item => item.isVegetarian === true);
  res.json(vegItems);
});

app.get('/menu/categories', (req, res) => {
  const categoryCounts = menu.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const categories = Object.entries(categoryCounts).map(([name, itemCount]) => ({ name, itemCount }));

  res.json({ categories });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
