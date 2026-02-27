# Chuks Kitchen — Nigerian Home Cooking Website

## Project Overview

**Chuks Kitchen** is a responsive, multi-page frontend website for a Nigerian home-cooking food ordering service. The site allows users to browse a curated menu of authentic Nigerian dishes, explore food categories, view chef's specials, manage orders, and sign in or create an account.

The project was built as a **Figma-to-code** implementation, translating provided design mockups into a fully functional, responsive React application.

### Key Pages

| Page          | Route       | Description                                                                                                                  |
| ------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Home**      | `/`         | Hero banner, search bar, popular categories grid, chef's specials, and a promotional banner                                  |
| **Explore**   | `/explore`  | Full restaurant menu organized by sections (Popular, Jollof Rice & Entrees, Swallow & Soups) with a vertical category filter |
| **My Orders** | `/myorders` | Order summary card with promo code input, line-item breakdown, delivery/pickup toggle, and checkout                          |
| **Sign In**   | `/signin`   | Split-panel login page with email/password form and social auth options                                                      |
| **Sign Up**   | `/signup`   | Split-panel registration page with email, phone, password fields, terms checkbox, and social auth                            |

---

## Tech Stack

| Technology               | Version    | Purpose                                                                            |
| ------------------------ | ---------- | ---------------------------------------------------------------------------------- |
| **React**                | 19.x       | Component-based UI library for building reusable, declarative interfaces           |
| **Vite**                 | 8.x (beta) | Lightning-fast dev server with HMR and optimized production builds                 |
| **React Router DOM**     | 7.x        | Client-side routing for SPA navigation between pages                               |
| **Tailwind CSS**         | 4.x        | Utility-first CSS framework for rapid, responsive styling without custom CSS files |
| **Inter** (Google Fonts) | —          | Clean, modern sans-serif typeface for professional typography                      |

### Why These Choices?

- **React + Vite**: Vite provides near-instant hot module replacement during development, making the iterative build process extremely fast. React's component model allowed us to extract shared UI (Navbar, Footer) into reusable components.
- **Tailwind CSS v4**: Eliminates the need for separate CSS files per component. Every responsive breakpoint, hover state, and layout property is expressed directly in the JSX, keeping styling co-located with markup. The `@import "tailwindcss"` syntax in v4 replaces the older `@tailwind` directives.
- **React Router DOM**: Enables seamless client-side page transitions without full-page reloads, critical for a multi-page food ordering experience.

---

## Project Structure

```
trueminds-project/
├── public/                     # Static assets served as-is
├── src/
│   ├── assets/                 # Image assets (food photos, icons, backgrounds)
│   │   ├── Chuks Kitchen.png          # Brand logo
│   │   ├── Food-Background.png       # HomePage hero background
│   │   ├── Explore-Page.png           # ExplorePage hero background
│   │   ├── SignIn-BackgroundImage.png # Auth pages left panel
│   │   ├── search-icon.png            # Search bar icon
│   │   ├── Up arrow.png              # Scroll-to-top icon
│   │   └── ... (food item images, social icons, form icons)
│   │
│   ├── components/
│   │   ├── Navbar.jsx          # 🔁 Shared responsive navbar with hamburger menu
│   │   ├── Footer.jsx          # 🔁 Shared responsive footer
│   │   ├── HomePage.jsx        # Landing page with hero, categories, specials
│   │   ├── ExplorePage.jsx     # Full menu with category filter & food grid
│   │   ├── MyOrders.jsx        # Order summary & checkout page
│   │   ├── SignIn.jsx          # Login page (split layout)
│   │   └── SignUp.jsx          # Registration page (split layout)
│   │
│   ├── App.jsx                 # Root component with React Router configuration
│   ├── App.css                 # (Empty — all styling is via Tailwind utilities)
│   ├── index.css               # Global styles: Tailwind import, Inter font, resets
│   └── main.jsx                # Entry point — renders App into DOM
│
├── index.html                  # HTML shell with root div
├── vite.config.js              # Vite configuration with React and Tailwind plugins
├── package.json                # Dependencies and npm scripts
└── README.md                   # This file
```

### Key Files Explained

- **`Navbar.jsx`** — Reusable navigation component used across all pages (except auth pages). Accepts an `activePage` prop to highlight the current page link. On desktop (≥768px), renders horizontal links; on mobile, renders an animated hamburger toggle that reveals a slide-down menu. Uses React `useState` for toggle state.

- **`Footer.jsx`** — Shared footer with a 4-column responsive grid (brand info, quick links, contact, social). Includes a scroll-to-top button. Grid collapses to 1-column on mobile and 2-columns on tablet viewports.

- **`HomePage.jsx`** — Data-driven page using arrays (`categories`, `specials`) to render food cards via `.map()`, avoiding repetitive JSX. The search bar uses a negative margin (`-mt-7`) to overlap the hero section's bottom edge.

- **`ExplorePage.jsx`** — Features an interactive vertical menu category filter with `useState` for the active selection. Food sections are data-driven and rendered from a `sections` array. The active category has an orange left-border highlight.

- **`index.css`** — Imports Tailwind CSS v4 via `@import "tailwindcss"`, loads the Inter font from Google Fonts, and sets global overflow/reset rules to prevent horizontal scroll.

---

## Design Interpretation

### Figma-to-Code Translation

1. **Navbar**: The Figma showed a horizontal navbar with the Chuks Kitchen logo, navigation links (Home, Explore, My Orders, Account), and a Login button. This was implemented as a **shared component** with an `activePage` prop to highlight the current route in orange. On mobile, the navbar collapses into a **hamburger menu** with an animated three-line-to-X toggle.

2. **Hero Section (HomePage)**: The Figma displayed a full-width food background image with overlaid white text and a CTA button. The text was vertically centered, and a search bar sat at the boundary between the hero and the content below. This was achieved using `flex items-center` for vertical centering and a negative top margin on the search bar to create the overlapping effect.

3. **Food Card Grids**: The Figma showed food items in a 3-column layout. This was implemented using CSS Grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`) for full responsiveness. Each card has a rounded image, title, description (truncated to 2 lines via `line-clamp-2`), price, and an action button.

4. **Menu Categories (ExplorePage)**: The Figma displayed categories as a **vertical list** inside a white card, with the active category showing an orange left-border accent. This was implemented using `border-l-4 border-orange-500` on the active item with a light orange background.

5. **Auth Pages (SignIn/SignUp)**: The Figma showed a **split-panel layout** — a left decorative image panel and a right form panel. On mobile devices, the image panel is hidden (`hidden lg:flex`) and the form takes the full width.

6. **Footer**: Translated as a 4-column grid in a dark brown (`bg-amber-950`) container. Includes a scroll-to-top button styled as an orange circle with the up-arrow icon.

### Assumptions Made

- **Responsive behavior was inferred**: The Figma designs appeared to be desktop-only. All responsive breakpoints (mobile hamburger menu, card grid stacking, footer collapsing) were designed based on standard responsive best practices rather than explicit mobile Figma mockups.
- **Search bar is decorative**: No search functionality was implemented as there was no backend or search logic specified — it serves as a visual element matching the design.
- **Menu category filter is visual**: Clicking categories changes the highlight state but does not yet filter the food items below, as no filtering logic was specified.
- **Food data is static**: All menu items, prices, and descriptions are hardcoded in component-level arrays. In production, this data would come from an API.
- **Authentication is UI-only**: The Sign In and Sign Up forms are visual implementations without backend integration, form validation, or state management.

---

## How to Run

```bash
# Install dependencies
npm install

# Start development server (with hot reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The development server runs at `http://localhost:5173/` by default.

---

## Limitations & Improvements

### Current Limitations

- **No backend integration** — All data is hardcoded. No API calls, no database.
- **No form validation** — Auth pages accept any input without validation or error messaging.
- **No state management** — No global state (e.g., cart items, user session). Each page is self-contained.
- **No search functionality** — The search bar is purely visual.
- **Category filter is non-functional** — Clicking a category on the Explore page highlights it but doesn't filter the food grid.
- **No cart persistence** — "Add to Cart" buttons have no associated logic.

### What I Would Improve With More Time

1. **Functional category filtering** — Wire up the `activeCategory` state in ExplorePage to filter the displayed food sections, showing only items from the selected category.
2. **Shopping cart with Context API** — Implement a global cart using React Context, with add/remove/update functionality and a cart badge on the navbar.
3. **Form validation** — Add client-side validation to Sign In/Sign Up forms (email format, password strength, required fields) with inline error messages.
4. **Skeleton loading states** — Add shimmer/skeleton placeholders while images load to improve perceived performance.
5. **Image optimization** — Convert PNG assets to WebP format and implement lazy loading (`loading="lazy"`) for off-screen food images.
6. **Accessibility (a11y)** — Add ARIA labels to interactive elements, ensure proper focus management in the mobile menu, and verify keyboard navigation.
7. **Dark mode** — Add a theme toggle using Tailwind's `dark:` variant classes.
8. **Backend integration** — Connect to a REST API or Firebase for real menu data, user authentication, and order management.
9. **Unit & integration tests** — Add tests using React Testing Library and Vitest to cover component rendering and user interactions.
10. **Animation polish** — Add page transition animations using Framer Motion and micro-interactions on food card hover states.
