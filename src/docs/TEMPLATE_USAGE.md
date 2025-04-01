
# Template Usage Guide

This document provides guidance on how to use the template components and how to connect them to real data.

## Table of Contents

1. [Template Structure](#template-structure)
2. [Admin vs Frontend Templates](#admin-vs-frontend-templates)
3. [Connecting to Real Data](#connecting-to-real-data)
4. [Premium UI Features](#premium-ui-features)
5. [Mobile Responsiveness](#mobile-responsiveness)
6. [Customizing Templates](#customizing-templates)
7. [Animation & Effects](#animation--effects)
8. [Server-Side Integration](#server-side-integration)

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

## Premium UI Features

The templates include numerous premium UI features to enhance user experience:

### Gradient Texts & Backgrounds

```tsx
// Gradient text with tailwind
<h1 className="bg-gradient-to-r from-primary via-primary/90 to-primary/80 bg-clip-text text-transparent">
  Premium Title
</h1>

// Gradient backgrounds
<div className="bg-gradient-to-br from-background to-muted/50">
  Content
</div>
```

### Glass Morphism

A modern, translucent effect for cards and panels:

```tsx
<div className="glass">
  Your content here
</div>
```

### Premium Cards

Styled cards with hover effects:

```tsx
<Card className="card-premium">
  <CardContent>
    Your content here
  </CardContent>
</Card>
```

### Hover Effects

Interactive elements with smooth transitions:

```tsx
<Button className="transition-premium">
  Click Me
</Button>

<Link className="hover-link">
  Learn More
</Link>
```

## Mobile Responsiveness

All templates are designed to be fully responsive across all device sizes:

1. **Responsive Grid Layouts**: Using Tailwind's grid classes with responsive breakpoints.
2. **Conditional Rendering**: Showing/hiding certain elements based on screen size.
3. **Stacked Layouts**: Changing flex direction from row to column on smaller screens.
4. **Mobile Navigation**: Collapsible sidebar and hamburger menu for mobile devices.
5. **Touch-Optimized Controls**: Larger hit areas and spacing for mobile users.

Key responsive utility classes:

```tsx
// Base element that changes with screen size
<div className="w-full md:w-1/2 lg:w-1/3">
  Content scales with screen size
</div>

// Visibility changes
<div className="hidden md:block">
  Only visible on medium screens and up
</div>

// Flex direction changes
<div className="flex flex-col sm:flex-row">
  Stacks vertically on mobile, horizontally on larger screens
</div>
```

## Animation & Effects

The templates include numerous animations for a premium feel:

### Fade-In Animations

```tsx
<div className="animate-fade-in">
  This content will fade in
</div>
```

### Slide-In Animations

```tsx
<div className="animate-slide-in-left">
  This slides in from the left
</div>

<div className="animate-slide-in-right">
  This slides in from the right
</div>

<div className="animate-slide-in-up">
  This slides in from the bottom
</div>
```

### Staggered Animations

For list items or grid elements:

```tsx
{items.map((item, index) => (
  <div 
    key={item.id} 
    className="animate-fade-in" 
    style={{ animationDelay: `${index * 0.1}s` }}
  >
    {item.name}
  </div>
))}
```

### Hover Transitions

```tsx
<button className="transition-all duration-300 hover:scale-105 hover:shadow-md">
  Interactive Button
</button>
```

## Customizing Templates

1. **Theme Colors**: Modify the color scheme in `tailwind.config.ts` to match your brand.
2. **Component Composition**: All templates use a component-based approach for easy customization.
3. **Layout Adjustments**: Both admin and frontend layouts can be customized to fit specific needs.
4. **Typography**: Update font styles to match your brand's personality.

### Example: Customizing Theme Colors

```typescript
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        // Add your custom colors
        brand: {
          light: '#f7fafc',
          DEFAULT: '#1a202c',
          dark: '#171923',
        },
      },
    },
  },
}
```

### Customizing the Frontend Layout

The `FrontendLayout` component can be customized to match your brand:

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

## Server-Side Integration

The templates are designed to work seamlessly with various backend technologies:

### RESTful API Integration

```typescript
// Example of a service with CRUD operations
export const productsService = {
  getProducts: async (params: QueryParams) => {
    return ApiService.get('/api/products', { params });
  },
  
  getProduct: async (id: string) => {
    return ApiService.get(`/api/products/${id}`);
  },
  
  createProduct: async (data: ProductCreateData) => {
    return ApiService.post('/api/products', data);
  },
  
  updateProduct: async (id: string, data: ProductUpdateData) => {
    return ApiService.put(`/api/products/${id}`, data);
  },
  
  deleteProduct: async (id: string) => {
    return ApiService.delete(`/api/products/${id}`);
  }
};
```

### Authentication Integration

```tsx
// Example of a protected route with authentication
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/use-auth';

function ProtectedRoute({ children }) {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return <div>Loading...</div>;
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

// Usage in routes
<Route 
  path="/admin/*" 
  element={
    <ProtectedRoute>
      <DashboardLayout />
    </ProtectedRoute>
  }
/>
```

### Real-time Updates

Using WebSockets or Server-Sent Events:

```typescript
// Hook for real-time updates
import { useState, useEffect } from 'react';

export function useRealtimeData(endpoint) {
  const [data, setData] = useState([]);
  
  useEffect(() => {
    const eventSource = new EventSource(`/api/events/${endpoint}`);
    
    eventSource.onmessage = (event) => {
      const newData = JSON.parse(event.data);
      setData(newData);
    };
    
    return () => {
      eventSource.close();
    };
  }, [endpoint]);
  
  return data;
}

// Usage in component
function OrdersRealtime() {
  const orders = useRealtimeData('orders');
  
  return (
    <div>
      {orders.map(order => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
}
```

These templates are ready to be integrated with your preferred backend technology, whether it's Node.js, Python, .NET, or any other platform that provides HTTP APIs.
