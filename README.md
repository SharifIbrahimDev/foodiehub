# FoodieHub

A modern, responsive two-page food ordering website built with **React**, **React Router**, and **Context API**.

## Pages & Team Division

| Route | Page | Owner | Branch |
| --- | --- | --- | --- |
| `/` | Food Menu | Ibrahim Sharif Abubakar | `feature/menu-page` |
| `/cart` | Cart & Checkout | Abubakar Shu'aibu | `feature/cart-page` |

## Shared State (`src/context/CartContext.jsx`)

Use the `useCart()` hook inside any component:

```js
const {
  cartItems,
  cartCount,
  subtotal,
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = useCart();
```

## Food Data Shape (`src/data/foods.js`)

```js
{
  id: 1,
  name: 'Classic Cheeseburger',
  price: 4500,
  image: 'https://...',
  category: 'Burgers',
  description: '...',
  rating: 4.8,
  prepTime: '15–20 min',
}
```

## Local Setup

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

## Git Collaboration Workflow

1. Repo owner creates the `foodiehub` repo on GitHub and invites teammate under **Settings → Collaborators**.
2. Push `main` with the shared setup.
3. Developer 2 clones the repo and runs:
   ```bash
   npm install
   git checkout -b feature/cart-page
   ```
4. Both developers open Pull Requests into `main` when ready.
