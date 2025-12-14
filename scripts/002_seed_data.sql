-- Seed categories
INSERT INTO categories (name, description) VALUES
  ('Chocolates', 'Rich and creamy chocolate treats'),
  ('Candies', 'Classic hard and soft candies'),
  ('Gummies', 'Chewy gummy treats in various shapes'),
  ('Cookies', 'Fresh baked cookies and biscuits'),
  ('Cakes', 'Delicious cakes and pastries'),
  ('Ice Cream', 'Frozen desserts and ice cream treats')
ON CONFLICT (name) DO NOTHING;

-- Seed sweets
INSERT INTO sweets (name, description, price, stock_quantity, category_id, image_url, is_available) VALUES
  ('Dark Chocolate Truffle', 'Rich dark chocolate truffle with a smooth ganache center', 2.99, 50, (SELECT id FROM categories WHERE name = 'Chocolates'), '/placeholder.svg?height=200&width=200', true),
  ('Milk Chocolate Bar', 'Creamy milk chocolate bar made with premium cocoa', 3.49, 75, (SELECT id FROM categories WHERE name = 'Chocolates'), '/placeholder.svg?height=200&width=200', true),
  ('White Chocolate Hearts', 'Heart-shaped white chocolate pieces', 4.99, 30, (SELECT id FROM categories WHERE name = 'Chocolates'), '/placeholder.svg?height=200&width=200', true),
  ('Rainbow Lollipops', 'Colorful swirl lollipops in fruity flavors', 1.99, 100, (SELECT id FROM categories WHERE name = 'Candies'), '/placeholder.svg?height=200&width=200', true),
  ('Butterscotch Drops', 'Classic butterscotch hard candies', 2.49, 80, (SELECT id FROM categories WHERE name = 'Candies'), '/placeholder.svg?height=200&width=200', true),
  ('Mint Swirls', 'Refreshing peppermint hard candies', 1.79, 120, (SELECT id FROM categories WHERE name = 'Candies'), '/placeholder.svg?height=200&width=200', true),
  ('Gummy Bears', 'Assorted fruit-flavored gummy bears', 3.99, 60, (SELECT id FROM categories WHERE name = 'Gummies'), '/placeholder.svg?height=200&width=200', true),
  ('Sour Worms', 'Tangy sour gummy worms', 3.49, 45, (SELECT id FROM categories WHERE name = 'Gummies'), '/placeholder.svg?height=200&width=200', true),
  ('Peach Rings', 'Sweet peach-flavored gummy rings', 2.99, 55, (SELECT id FROM categories WHERE name = 'Gummies'), '/placeholder.svg?height=200&width=200', true),
  ('Chocolate Chip Cookie', 'Classic chocolate chip cookie', 2.49, 40, (SELECT id FROM categories WHERE name = 'Cookies'), '/placeholder.svg?height=200&width=200', true),
  ('Oatmeal Raisin', 'Soft oatmeal cookie with raisins', 2.29, 35, (SELECT id FROM categories WHERE name = 'Cookies'), '/placeholder.svg?height=200&width=200', true),
  ('Red Velvet Cupcake', 'Moist red velvet cupcake with cream cheese frosting', 4.99, 20, (SELECT id FROM categories WHERE name = 'Cakes'), '/placeholder.svg?height=200&width=200', true),
  ('Vanilla Bean Ice Cream', 'Premium vanilla bean ice cream pint', 6.99, 25, (SELECT id FROM categories WHERE name = 'Ice Cream'), '/placeholder.svg?height=200&width=200', true),
  ('Strawberry Sorbet', 'Refreshing strawberry sorbet', 5.99, 20, (SELECT id FROM categories WHERE name = 'Ice Cream'), '/placeholder.svg?height=200&width=200', true)
ON CONFLICT DO NOTHING;
