# SECE Market

A React and Vite frontend for the [SECE Market backend](https://github.com/madhumithajr2025it-bit/backend_sece_ecom). The interface follows the backend's current product-catalog and account features.

## Features

- Register as a buyer or seller, and sign in with the backend's JWT authentication.
- Authenticated buyers can browse the product catalog.
- Sellers can add, edit and delete their own product listings.
- Administrator tokens can manage any listing. Admin accounts are not self-registered through the UI.
- Product requests use the backend's `/products` and `/product/:id` routes.

The backend does not currently provide cart, checkout, order, payment or product-category APIs, so these are intentionally not presented as working features.

## Run locally

1. Start the backend with its documented MongoDB and JWT environment variables. By default, it listens on `http://localhost:3000`.
2. Install frontend dependencies and start Vite:

   ```sh
   npm install
   npm run dev
   ```

The frontend defaults to `http://localhost:3000` for API requests. To use a different backend origin, create a `.env.local` file in the frontend root:

```env
VITE_API_URL=http://localhost:3000
```

## Checks

```sh
npm run lint
npm run build
```
