# SpareItUp Test App

A comprehensive test application built with Next.js 15, TypeScript, and Tailwind CSS for testing `@app/` and `@components/` directories.

## Features

### 🏗️ App Directory Structure (`@app/`)
- **Root Layout** (`layout.tsx`) - Global layout with metadata and fonts
- **Route Group Layout** (`(root)/layout.tsx`) - Layout for root route group with header and navigation
- **Home Page** (`(root)/page.tsx`) - Main landing page with component showcase
- **About Page** (`about/page.tsx`) - Information about the test app
- **Contact Page** (`contact/page.tsx`) - Contact form with state management
- **Test Page** (`test/page.tsx`) - Interactive testing environment
- **Error Pages** (`not-found.tsx`, `global-error.tsx`) - Error handling

### 🧩 Component Library (`@components/`)
- **Header** (`Header.tsx`) - App header with logo and login button
- **Navigation** (`Navigation.tsx`) - Navigation menu with routing
- **Card** (`Card.tsx`) - Reusable card component
- **Button** (`Button.tsx`) - Button component with variants and sizes
- **Counter** (`Counter.tsx`) - State management example

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Testing Features

### Component Testing
- Test different button variants (primary, secondary, outline)
- Test button sizes (small, medium, large)
- Test card component styling
- Interactive counter with state management

### Routing Testing
- Navigation between pages
- Route group functionality
- Error page handling
- 404 page testing

### State Management
- Form state management
- Component state updates
- Test results tracking

### Form Testing
- Input validation
- Form submission
- Controlled components

## Project Structure

```
client/src/
├── app/
│   ├── (root)/
│   │   ├── layout.tsx      # Route group layout
│   │   └── page.tsx        # Home page
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── contact/
│   │   └── page.tsx        # Contact page
│   ├── test/
│   │   └── page.tsx        # Test page
│   ├── layout.tsx          # Root layout
│   ├── globals.css         # Global styles
│   ├── not-found.tsx       # 404 page
│   ├── global-error.tsx    # Error page
│   └── sitemap.ts          # Sitemap
└── components/
    ├── Header.tsx          # App header
    ├── Navigation.tsx      # Navigation menu
    ├── Card.tsx            # Card component
    ├── Button.tsx          # Button component
    └── Counter.tsx         # Counter component
```

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React 19** - Latest React features
- **ESLint** - Code linting

## Development Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production with Turbopack
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Testing the App

1. **Navigate through pages** using the navigation menu
2. **Test components** on the Test page with interactive tabs
3. **Try the counter** to see state management in action
4. **Fill out the contact form** to test form handling
5. **Test error pages** by navigating to non-existent routes

This test app provides a solid foundation for testing Next.js app directory features, component architecture, and modern React patterns.
