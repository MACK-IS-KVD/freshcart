-- FreshCart product catalogue seed data
-- Source: src/data/productCatalogue.js (defaultProducts, 21 items)

INSERT INTO public.products (id, name, category, price, unit, image, stock)
VALUES
  (1, 'Fresh Tomatoes', 'Vegetables', 40, '500g', 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600&q=80&auto=format&fit=crop', 25),
  (2, 'Carrots', 'Vegetables', 35, '500g', 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&q=80&auto=format&fit=crop', 30),
  (3, 'Broccoli', 'Vegetables', 60, '1 head', 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600&q=80&auto=format&fit=crop', 12),
  (4, 'Baby Spinach', 'Vegetables', 30, '250g', 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&q=80&auto=format&fit=crop', 4),
  (5, 'Red Onions', 'Vegetables', 45, '1kg', 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=600&q=80&auto=format&fit=crop', 40),
  (6, 'Potatoes', 'Vegetables', 38, '1kg', 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&q=80&auto=format&fit=crop', 50),
  (7, 'Robusta Bananas', 'Fruits', 50, '1 dozen', 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&q=80&auto=format&fit=crop', 20),
  (8, 'Shimla Apples', 'Fruits', 180, '1kg', 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&q=80&auto=format&fit=crop', 15),
  (9, 'Strawberries', 'Fruits', 120, '200g', 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&q=80&auto=format&fit=crop', 3),
  (10, 'Hass Avocado', 'Fruits', 99, '1 pc', 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=600&q=80&auto=format&fit=crop', 10),
  (11, 'Nagpur Oranges', 'Fruits', 90, '1kg', 'https://images.unsplash.com/photo-1547514701-42782101795e?w=600&q=80&auto=format&fit=crop', 18),
  (12, 'Green Grapes', 'Fruits', 85, '500g', 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=600&q=80&auto=format&fit=crop', 0),
  (13, 'Toned Milk', 'Dairy & Eggs', 28, '500ml', 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&q=80&auto=format&fit=crop', 35),
  (14, 'Farm Eggs', 'Dairy & Eggs', 84, '12 pcs', 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=600&q=80&auto=format&fit=crop', 22),
  (15, 'Cheddar Cheese', 'Dairy & Eggs', 150, '200g', 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=600&q=80&auto=format&fit=crop', 8),
  (16, 'Greek Yogurt', 'Dairy & Eggs', 65, '400g', 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80&auto=format&fit=crop', 14),
  (17, 'Sourdough Bread', 'Bakery', 110, '400g', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80&auto=format&fit=crop', 9),
  (18, 'Basmati Rice', 'Pantry', 140, '1kg', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80&auto=format&fit=crop', 28),
  (19, 'Coffee Beans', 'Beverages', 320, '250g', 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80&auto=format&fit=crop', 11),
  (20, 'Orange Juice', 'Beverages', 99, '1L', 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600&q=80&auto=format&fit=crop', 16),
  (21, 'Potato Chips', 'Snacks', 20, '52g', 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&q=80&auto=format&fit=crop', 60)
ON CONFLICT (id) DO UPDATE
SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  price = EXCLUDED.price,
  unit = EXCLUDED.unit,
  image = EXCLUDED.image,
  stock = EXCLUDED.stock;


