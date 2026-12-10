// FreshCart product catalogue — default seed data (Samridhi).
// Shape: { id, name, category, price, unit, image, stock }
const img = (id) => `https://images.unsplash.com/${id}?w=600&q=80&auto=format&fit=crop`;

export const CATEGORIES = ['Fruits', 'Vegetables', 'Dairy & Eggs', 'Bakery', 'Pantry', 'Beverages', 'Snacks'];

export const defaultProducts = [
  { id: 1, name: 'Fresh Tomatoes', category: 'Vegetables', price: 40, unit: '500g', image: img('photo-1546094096-0df4bcaaa337'), stock: 25 },
  { id: 2, name: 'Carrots', category: 'Vegetables', price: 35, unit: '500g', image: img('photo-1598170845058-32b9d6a5da37'), stock: 30 },
  { id: 3, name: 'Broccoli', category: 'Vegetables', price: 60, unit: '1 head', image: img('photo-1459411621453-7b03977f4bfc'), stock: 12 },
  { id: 4, name: 'Baby Spinach', category: 'Vegetables', price: 30, unit: '250g', image: img('photo-1576045057995-568f588f82fb'), stock: 4 },
  { id: 5, name: 'Red Onions', category: 'Vegetables', price: 45, unit: '1kg', image: img('photo-1618512496248-a07fe83aa8cb'), stock: 40 },
  { id: 6, name: 'Potatoes', category: 'Vegetables', price: 38, unit: '1kg', image: img('photo-1518977676601-b53f82aba655'), stock: 50 },
  { id: 7, name: 'Robusta Bananas', category: 'Fruits', price: 50, unit: '1 dozen', image: img('photo-1571771894821-ce9b6c11b08e'), stock: 20 },
  { id: 8, name: 'Shimla Apples', category: 'Fruits', price: 180, unit: '1kg', image: img('photo-1560806887-1e4cd0b6cbd6'), stock: 15 },
  { id: 9, name: 'Strawberries', category: 'Fruits', price: 120, unit: '200g', image: img('photo-1464965911861-746a04b4bca6'), stock: 3 },
  { id: 10, name: 'Hass Avocado', category: 'Fruits', price: 99, unit: '1 pc', image: img('photo-1523049673857-eb18f1d7b578'), stock: 10 },
  { id: 11, name: 'Nagpur Oranges', category: 'Fruits', price: 90, unit: '1kg', image: img('photo-1547514701-42782101795e'), stock: 18 },
  { id: 12, name: 'Green Grapes', category: 'Fruits', price: 85, unit: '500g', image: img('photo-1537640538966-79f369143f8f'), stock: 0 },
  { id: 13, name: 'Toned Milk', category: 'Dairy & Eggs', price: 28, unit: '500ml', image: img('photo-1563636619-e9143da7973b'), stock: 35 },
  { id: 14, name: 'Farm Eggs', category: 'Dairy & Eggs', price: 84, unit: '12 pcs', image: img('photo-1582722872445-44dc5f7e3c8f'), stock: 22 },
  { id: 15, name: 'Cheddar Cheese', category: 'Dairy & Eggs', price: 150, unit: '200g', image: img('photo-1486297678162-eb2a19b0a32d'), stock: 8 },
  { id: 16, name: 'Greek Yogurt', category: 'Dairy & Eggs', price: 65, unit: '400g', image: img('photo-1488477181946-6428a0291777'), stock: 14 },
  { id: 17, name: 'Sourdough Bread', category: 'Bakery', price: 110, unit: '400g', image: img('photo-1509440159596-0249088772ff'), stock: 9 },
  { id: 18, name: 'Basmati Rice', category: 'Pantry', price: 140, unit: '1kg', image: img('photo-1586201375761-83865001e31c'), stock: 28 },
  { id: 19, name: 'Coffee Beans', category: 'Beverages', price: 320, unit: '250g', image: img('photo-1559056199-641a0ac8b55e'), stock: 11 },
  { id: 20, name: 'Orange Juice', category: 'Beverages', price: 99, unit: '1L', image: img('photo-1600271886742-f049cd451bba'), stock: 16 },
  { id: 21, name: 'Potato Chips', category: 'Snacks', price: 20, unit: '52g', image: img('photo-1566478989037-eec170784d0b'), stock: 60 },
];
