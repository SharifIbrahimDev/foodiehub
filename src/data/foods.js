export const categories = [
  'All',
  'Burgers',
  'Pizza',
  'Rice Dishes',
  'Chicken',
  'Sides',
  'Drinks',
];

export const foods = [
  {
    id: 1,
    name: 'Classic Cheeseburger',
    price: 4500,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    category: 'Burgers',
    description: 'Juicy grilled beef patty, melted cheddar, crisp lettuce, tomato, and house sauce.',
    rating: 4.8,
    prepTime: '15–20 min',
  },
  {
    id: 2,
    name: 'Smoky BBQ Double Burger',
    price: 6200,
    image:
      'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80',
    category: 'Burgers',
    description: 'Double beef patties glazed in smoky BBQ sauce with caramelized onions and Swiss cheese.',
    rating: 4.9,
    prepTime: '20–25 min',
  },
  {
    id: 3,
    name: 'Margherita Wood-Fired Pizza',
    price: 7500,
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    category: 'Pizza',
    description: 'Fresh mozzarella, San Marzano tomato sauce, basil leaves, and extra-virgin olive oil.',
    rating: 4.7,
    prepTime: '20–25 min',
  },
  {
    id: 4,
    name: 'Pepperoni Feast Pizza',
    price: 8800,
    image:
      'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80',
    category: 'Pizza',
    description: 'Crispy thin crust loaded with spicy pepperoni slices and bubbly mozzarella cheese.',
    rating: 4.8,
    prepTime: '20–25 min',
  },
  {
    id: 5,
    name: 'Smoky Jollof Rice & Chicken',
    price: 5200,
    image:
      'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=800&q=80',
    category: 'Rice Dishes',
    description: 'Party-style smoky jollof rice served with spiced grilled chicken and sweet fried plantain.',
    rating: 4.9,
    prepTime: '20–30 min',
  },
  {
    id: 6,
    name: 'Special Fried Rice Combo',
    price: 5500,
    image:
      'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80',
    category: 'Rice Dishes',
    description: 'Aromatic stir-fried rice tossed with crisp veggies, tender shrimp, and diced grilled chicken.',
    rating: 4.7,
    prepTime: '20–25 min',
  },
  {
    id: 7,
    name: 'Crispy Honey Garlic Wings',
    price: 4800,
    image:
      'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80',
    category: 'Chicken',
    description: 'Eight golden crispy chicken wings tossed in our signature honey garlic glaze.',
    rating: 4.8,
    prepTime: '15–20 min',
  },
  {
    id: 8,
    name: 'Grilled Peri-Peri Chicken',
    price: 6800,
    image:
      'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80',
    category: 'Chicken',
    description: 'Flame-grilled half chicken marinated in citrus herb and spicy peri-peri blend.',
    rating: 4.8,
    prepTime: '25–30 min',
  },
  {
    id: 9,
    name: 'Loaded Cheese Fries',
    price: 3000,
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
    category: 'Sides',
    description: 'Golden skin-on fries topped with warm cheddar sauce, jalapeños, and spring onions.',
    rating: 4.6,
    prepTime: '10–15 min',
  },
  {
    id: 10,
    name: 'Creamy Coleslaw Salad',
    price: 1800,
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    category: 'Sides',
    description: 'Crisp shredded cabbage, carrots, and herbs tossed in a light tangy dressing.',
    rating: 4.5,
    prepTime: '5–10 min',
  },
  {
    id: 11,
    name: 'Chilled Citrus Lemonade',
    price: 2000,
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    category: 'Drinks',
    description: 'Freshly squeezed lemon and orange juice over ice with a hint of mint.',
    rating: 4.7,
    prepTime: '5 min',
  },
  {
    id: 12,
    name: 'Iced Caramel Latte',
    price: 2800,
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
    category: 'Drinks',
    description: 'Chilled espresso blended with velvety milk and rich buttery caramel syrup.',
    rating: 4.8,
    prepTime: '5 min',
  },
];

export const formatPrice = (amount) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
