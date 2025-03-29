
# Template Usage Guide

This document provides guidance on how to use the template components and how to connect them to real data.

## Table of Contents

1. [Template Structure](#template-structure)
2. [Connecting to Real Data](#connecting-to-real-data)
3. [Mobile Responsiveness](#mobile-responsiveness)
4. [Customizing Templates](#customizing-templates)

## Template Structure

Each template follows a consistent structure:

```
src/
├── components/
│   ├── template/  <- Shared template components
│   └── ui/        <- UI components (shadcn/ui)
├── hooks/
│   └── use-data-template.tsx  <- Template for data fetching hooks
├── lib/
│   └── api.ts     <- API client utilities
├── pages/
│   └── template/  <- Template pages
│       ├── ecommerce/
│       ├── cms/
│       └── ...
└── services/
    └── api-template.ts  <- Template for API services
```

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

// Add more hooks as needed
```

### Step 3: Use the Hooks in Components

```tsx
import { useProducts } from '@/hooks/use-products';

function ProductsList() {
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
```

## Mobile Responsiveness

All templates are designed to be mobile-responsive. Key techniques used:

1. **Responsive Grid Layouts**: Using Tailwind's grid classes with responsive breakpoints.
2. **Conditional Rendering**: Hiding certain elements on mobile using the `hidden md:block` pattern.
3. **Stacked Layouts**: Changing flex direction from row to column on small screens.
4. **Responsive Text Sizes**: Adjusting font sizes using responsive utility classes.

## Customizing Templates

1. **Component Composition**: All templates use a component-based approach, making it easy to swap out components or modify them.
2. **Consistent Styling**: Use the `class` props to override styling as needed.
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
