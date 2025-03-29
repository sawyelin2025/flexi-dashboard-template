
# Template Usage Guide

This document provides guidance on how to use the template components and how to connect them to real data.

## Table of Contents

1. [Template Structure](#template-structure)
2. [Admin vs Frontend Templates](#admin-vs-frontend-templates)
3. [Connecting to Real Data](#connecting-to-real-data)
4. [Mobile Responsiveness](#mobile-responsiveness)
5. [Customizing Templates](#customizing-templates)

## Template Structure

Each template follows a consistent structure:

```
src/
├── components/
│   ├── template/  <- Shared template components
│   └── ui/        <- UI components (shadcn/ui)
├── hooks/
│   └── use-data-template.tsx  <- Template for data fetching hooks
├── layouts/
│   ├── dashboard-layout.tsx   <- Layout for admin panels
│   └── frontend-layout.tsx    <- Layout for user-facing frontends
├── lib/
│   └── api.ts     <- API client utilities
├── pages/
│   └── template/  <- Template pages
│       ├── ecommerce/     <- Admin ecommerce templates
│       ├── cms/           <- Admin CMS templates
│       └── frontend/      <- User-facing frontend templates
│           ├── ecommerce/ <- Frontend store templates
│           └── cms/       <- Frontend blog templates
└── services/
    └── api-template.ts  <- Template for API services
```

## Admin vs Frontend Templates

The template collection includes both admin panel templates and user-facing frontend templates:

### Admin Templates
- Dashboard: Analytics and overview panels
- E-commerce: Product, order, and customer management
- CMS: Content management for pages, posts, and media
- Project Management: Task and project tracking
- User Management: User accounts and permissions
- Settings: Application configuration

### Frontend Templates
- E-commerce Store: User-facing online store with product listings, product details, and checkout
- Blog/CMS: Public-facing blog with articles, categories, and author information

Both admin and frontend templates can be connected to the same data sources to create a complete application.

## Connecting to Real Data

### Step 1: Create an API Service

Copy the template from `src/services/api-template.ts`:

```typescript
// src/services/products-api.ts
import { ApiService } from '@/lib/api';

interface Product {
  id: number;
  name: string;
  price: number;
  // Add more fields as needed
}

export const productsService = {
  getProducts: async (): Promise<Product[]> => {
    return ApiService.get('/api/products');
  },
  
  getProduct: async (id: number): Promise<Product> => {
    return ApiService.get(`/api/products/${id}`);
  },
  
  // Add more methods as needed
};
```

### Step 2: Create Data Hooks

Copy the template from `src/hooks/use-data-template.tsx`:

```typescript
// src/hooks/use-products.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productsService } from '@/services/products-api';

export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: productsService.getProducts
  });
};

export const useProduct = (id: number) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productsService.getProduct(id)
  });
};

// Add more hooks as needed
```

### Step 3: Use the Hooks in Components

```tsx
// Example for an admin panel (Product listing)
import { useProducts } from '@/hooks/use-products';

function ProductsAdminList() {
  const { data, isLoading, error } = useProducts();
  
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading products</div>;
  
  return (
    <div>
      {data.map(product => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  );
}

// Example for a frontend component (Product detail)
import { useProduct } from '@/hooks/use-products';
import { useParams } from 'react-router-dom';

function ProductDetail() {
  const { id } = useParams();
  const { data, isLoading, error } = useProduct(Number(id));
  
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading product</div>;
  
  return (
    <div>
      <h1>{data.name}</h1>
      <p>${data.price.toFixed(2)}</p>
      {/* More product details */}
    </div>
  );
}
```

### Step 4: Connect Frontend and Admin Views

Both the admin panel and the frontend components can use the same data hooks and services, ensuring consistency across your application:

```typescript
// src/services/articles-api.ts
export const articlesService = {
  getArticles: async () => { /* ... */ },
  getArticle: async (id) => { /* ... */ },
  createArticle: async (data) => { /* ... */ }, // Admin only
  updateArticle: async (id, data) => { /* ... */ }, // Admin only
  deleteArticle: async (id) => { /* ... */ } // Admin only
};

// src/hooks/use-articles.ts
// Hooks for both admin and frontend
export const useArticles = () => { /* ... */ };
export const useArticle = (id) => { /* ... */ };

// Admin-only hooks
export const useCreateArticle = () => { /* ... */ };
export const useUpdateArticle = () => { /* ... */ };
export const useDeleteArticle = () => { /* ... */ };
```

## Mobile Responsiveness

All templates are designed to be mobile-responsive. Key techniques used:

1. **Responsive Grid Layouts**: Using Tailwind's grid classes with responsive breakpoints.
2. **Conditional Rendering**: Hiding certain elements on mobile using the `hidden md:block` pattern.
3. **Stacked Layouts**: Changing flex direction from row to column on small screens.
4. **Responsive Text Sizes**: Adjusting font sizes using responsive utility classes.
5. **Mobile Navigation**: Collapsible mobile menus for both admin and frontend templates.

## Customizing Templates

1. **Component Composition**: All templates use a component-based approach, making it easy to swap out components or modify them.
2. **Consistent Styling**: Use the `className` props to override styling as needed.
3. **Theme Customization**: Modify the Tailwind theme in `tailwind.config.ts` to change colors, spacing, etc.
4. **Extending Components**: Create new components by extending existing ones.

### Example: Extending a Card Component

```tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

function CustomCard({ title, children }) {
  return (
    <Card className="border-primary/20">
      <CardHeader className="bg-primary/5">
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
}
```

### Customizing the Frontend Layout

The `FrontendLayout` component in `src/layouts/frontend-layout.tsx` can be customized to match your brand:

```tsx
// src/layouts/custom-frontend-layout.tsx
import { FrontendLayout } from '@/layouts/frontend-layout';

export function CustomFrontendLayout({ children }) {
  return (
    <FrontendLayout
      logo="Your Brand"
      navItems={[
        { title: "Home", href: "/" },
        { title: "Products", href: "/products" },
        { title: "About", href: "/about" },
        // Add your custom navigation items
      ]}
    >
      {children}
    </FrontendLayout>
  );
}
```
