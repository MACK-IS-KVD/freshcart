// Temporary data. Replace `image` with real photo URLs or the real catalogue later.
const picture = (emoji, colour) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="${colour}"/><text x="200" y="195" font-size="130" text-anchor="middle">${emoji}</text></svg>`,
  )}`

const make = (id, name, category, price, unit, emoji, colour, stock = 25) => ({
  id, name, category, price, unit, stock, image: picture(emoji, colour),
})

export const demoProducts = [
  make(1, 'Fresh Tomatoes', 'Vegetables', 40, '500g', '🍅', '#fde8e4'),
  make(2, 'Crunchy Carrots', 'Vegetables', 35, '500g', '🥕', '#ffeedd'),
  make(3, 'Broccoli', 'Vegetables', 60, '1 pc', '🥦', '#e6f4e1'),
  make(4, 'Bananas', 'Fruits', 55, '6 pcs', '🍌', '#fff6cf'),
  make(5, 'Red Apples', 'Fruits', 180, '1kg', '🍎', '#fde4e4'),
  make(6, 'Toned Milk', 'Dairy', 30, '500ml', '🥛', '#e8f1fb'),
  make(7, 'Paneer', 'Dairy', 95, '200g', '🧀', '#fff3d6'),
  make(8, 'Brown Bread', 'Bakery', 50, '400g', '🍞', '#f6eadc'),
  make(9, 'Basmati Rice', 'Staples', 140, '1kg', '🍚', '#eef0e8'),
  make(10, 'Roasted Almonds', 'Snacks', 220, '200g', '🥜', '#f3e5d8'),
  make(11, 'Orange Juice', 'Beverages', 110, '1L', '🧃', '#ffecd1'),
]

export const categories = [...new Set(demoProducts.map((p) => p.category))]
