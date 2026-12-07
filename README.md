# ShopWise — React E-Commerce Storefront

A responsive e-commerce storefront built with React and Vite. Product data is fetched live from the free [Fake Store API](https://fakestoreapi.com); the cart is managed locally with React Context and persisted in `localStorage`.

## Features
- Product listing fetched from `/products`
- Product details at `/product/:id`
- Search by product title
- Category filter from `/products/categories`
- Sort by price (low to high / high to low)
- Loading, error, and retry states
- Add to cart from cards and detail page
- Cart quantity controls, remove action, item totals, and grand total
- Live cart badge in navigation
- Persistent cart using `localStorage`
- Responsive mobile, tablet, and desktop layouts
- 404 page and client-side routing
- Bonus: wishlist toggle and dark mode

## Tech stack
React functional components, React Router, Context API, hooks (`useState`, `useEffect`, `useMemo`, `useContext`), Fetch API, Vite, and plain CSS. Icons use Lucide React.

## Run locally
1. Install Node.js (LTS).
2. Extract the ZIP and open this folder in a terminal.
3. Install packages:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local URL printed by Vite (usually `http://localhost:5173`).

Production build:
```bash
npm run build
npm run preview
```

## API
Base URL: `https://fakestoreapi.com`
- `GET /products`
- `GET /products/:id`
- `GET /products/categories`

The API is read-only for this project. Cart changes are intentionally stored in browser state and local storage, not sent to the API.

## Project structure
```text
src/
  components/  Header, Footer, ProductCard, ProductGrid, Loader, ErrorState
  context/     CartContext, ThemeContext
  pages/       Home, ProductDetails, Cart, NotFound
  services/    Fake Store API functions
  utils/       currency formatting
  App.jsx
  main.jsx
  styles.css
```

## Deployment
### Vercel
1. Push this folder to a public GitHub repository.
2. Import the repository into Vercel.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. Vercel automatically handles SPA rewrites for most Vite deployments; if direct refresh on nested routes fails, add a `vercel.json` rewrite.

### Netlify
1. Import the GitHub repository into Netlify.
2. Build command: `npm run build`; publish directory: `dist`.
3. The included `public/_redirects` file routes SPA paths to `index.html`.

## Git / submission checklist
The project includes a `.gitignore`. Create a public repository and make at least 12 meaningful commits while developing (do not fake or backdate commits). Suggested sequence:
1. Initialize Vite React app
2. Add app layout and global styles
3. Add API service
4. Build reusable product card
5. Fetch and render product list
6. Add loading and error states
7. Add category filtering
8. Add search
9. Add price sorting
10. Add product details route
11. Add cart context and badge
12. Add quantity controls and cart persistence
13. Add responsive styling
14. Add README and deployment config

## Screenshots
Add your own desktop and mobile screenshots here after running the app:
- `docs/screenshots/desktop.png`
- `docs/screenshots/mobile.png`

## AI usage note
AI assistance was used to scaffold and debug parts of this project, including component structure, styling, and documentation. Review and understand each component before submission, and personalize the implementation. Be prepared to explain the hooks, API requests, context state, routing, and cart calculations during your viva.

## Important
Product data requires an internet connection. The API may occasionally be unavailable; use the retry button shown in the app.
