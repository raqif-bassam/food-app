const MENU_ITEMS = [
  {
    id: 1,
    name: 'Margherita Pizza',
    description: 'Classic pizza with fresh mozzarella, tomato, and basil.',
    price: 9.99,
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=300&h=200&fit=crop',
  },
  {
    id: 2,
    name: 'Cheeseburger',
    description: 'Juicy beef patty with cheddar, lettuce, and tomato.',
    price: 7.49,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop',
  },
  {
    id: 3,
    name: 'Caesar Salad',
    description: 'Crisp romaine, parmesan, croutons, and Caesar dressing.',
    price: 6.25,
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300&h=200&fit=crop',
  },
  {
    id: 4,
    name: 'Spaghetti Bolognese',
    description: 'Al dente spaghetti tossed in a rich beef ragu.',
    price: 10.5,
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=200&fit=crop',
  },
  {
    id: 5,
    name: 'Sushi Platter',
    description: 'Assorted nigiri and maki rolls with soy and wasabi.',
    price: 14.0,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&h=200&fit=crop',
  },
  {
    id: 6,
    name: 'Chocolate Brownie',
    description: 'Warm fudge brownie served with vanilla ice cream.',
    price: 4.75,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300&h=200&fit=crop',
  },
  {
    id: 7,
    name: 'Chicken Tikka Masala',
    description: 'Tender chicken in creamy spiced tomato curry with basmati rice.',
    price: 11.99,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop',
  },
  {
    id: 8,
    name: 'Fish & Chips',
    description: 'Beer-battered cod with crispy fries and tartar sauce.',
    price: 9.25,
    image: 'https://images.unsplash.com/photo-1579208575657-c595a05383b7?w=300&h=200&fit=crop',
  },
  {
    id: 9,
    name: 'Veggie Wrap',
    description: 'Grilled vegetables, hummus, and feta in a warm tortilla.',
    price: 6.99,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300&h=200&fit=crop',
  },
  {
    id: 10,
    name: 'BBQ Pulled Pork Sandwich',
    description: 'Slow-smoked pork with tangy BBQ sauce and coleslaw.',
    price: 8.75,
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=300&h=200&fit=crop',
  },
  {
    id: 11,
    name: 'Pad Thai',
    description: 'Stir-fried rice noodles with shrimp, peanuts, and lime.',
    price: 10.99,
    image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=300&h=200&fit=crop',
  },
  {
    id: 12,
    name: 'Greek Salad',
    description: 'Tomatoes, cucumber, olives, red onion, and feta with olive oil.',
    price: 7.25,
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=300&h=200&fit=crop',
  },
  {
    id: 13,
    name: 'Pepperoni Pizza',
    description: 'Loaded with spicy pepperoni and stretchy mozzarella.',
    price: 10.99,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&h=200&fit=crop',
  },
  {
    id: 14,
    name: 'Tacos Al Pastor',
    description: 'Marinated pork with pineapple, cilantro, and onion on corn tortillas.',
    price: 8.49,
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300&h=200&fit=crop',
  },
  {
    id: 15,
    name: 'Tom Yum Soup',
    description: 'Spicy and sour Thai soup with shrimp, mushrooms, and lemongrass.',
    price: 6.99,
    image: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=300&h=200&fit=crop',
  },
  {
    id: 16,
    name: 'Falafel Plate',
    description: 'Crispy chickpea fritters with tahini, pickles, and pita bread.',
    price: 7.99,
    image: 'https://images.unsplash.com/photo-1593001874117-c99c800e3eb7?w=300&h=200&fit=crop',
  },
  {
    id: 17,
    name: 'Grilled Salmon',
    description: 'Atlantic salmon fillet with lemon butter sauce and asparagus.',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=300&h=200&fit=crop',
  },
  {
    id: 18,
    name: 'Mushroom Risotto',
    description: 'Creamy arborio rice with wild mushrooms and parmesan.',
    price: 11.5,
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=300&h=200&fit=crop',
  },
  {
    id: 19,
    name: 'Butter Chicken',
    description: 'Boneless chicken in a rich, buttery tomato-cream sauce with naan.',
    price: 12.49,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300&h=200&fit=crop',
  },
  {
    id: 20,
    name: 'Tiramisu',
    description: 'Espresso-soaked ladyfingers layered with mascarpone cream.',
    price: 5.99,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=200&fit=crop',
  },
];

/**
 * Simulates a GET /api/menu request.
 * Resolves after a short delay to mimic network latency.
 */
export function fetchMenuItems(delay = 800) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ok: true, data: MENU_ITEMS });
    }, delay);
  });
}
