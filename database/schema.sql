DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;

CREATE TABLE products(
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL CHECK (price >= 0),
  category VARCHAR(60),
  image_url TEXT,
  stock INT NOT NULL CHECK (stock >= 0),
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE orders(
  id SERIAL PRIMARY KEY,
  customer_name VARCHAR(20) NOT NULL,
  phone VARCHAR(15) NOT NULL,
  total NUMERIC(10,2) NOT NULL CHECK (total >= 0),
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE order_items(
  id SERIAL PRIMARY KEY,
  order_id INT REFERENCES orders(id),
  product_id INT REFERENCES products(id),
  quantity INT CHECK(quantity >= 0) NOT NULL,
  price NUMERIC(10,2) NOT NULL
);

CREATE INDEX idx_orders_created ON orders(created_at DESC);
CREATE INDEX idx_items_order ON order_items(order_id);
'''
INSERT INTO products(name,description,price,category)
VALUES ('MA MA ခေါက်ဆွဲ','အသင့်စားမာမားခေါက်ဆွဲ 3မိနစ်ပဲစောင့်',1200,'မုန့်'),
  ('ကြက်ဥ','protein ဖြည့်စွက်စာ အားရှိ',600,'အစားအသောက်'),
  ('ကော်ဖီ','လန်းဆန်းတက်ကြွစေမယ့် coffee',700,'အအေးများ'),
  ('ထီး','သွားလေရာယူသွားနိုင် အကာအကွယ်ပေးသည်',-,'ပစ္စည်း')
'''