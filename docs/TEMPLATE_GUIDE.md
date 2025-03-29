
# Dashboard Template Guide

This document provides guidance on how to use, customize, and extend the dashboard template for your projects.

## Table of Contents

1. [Project Structure](#project-structure)
2. [Template Organization](#template-organization)
3. [Connecting to Real Data](#connecting-to-real-data)
4. [Creating New Templates](#creating-new-templates)
5. [Mobile Responsiveness](#mobile-responsiveness)

## Project Structure

The project follows a modular architecture to make it easy to maintain and extend:

```
src/
├── components/         # Reusable UI components
│   ├── ui/             # Base UI components from shadcn/ui
│   └── ...             # Custom components
├── hooks/              # Custom React hooks
├── layouts/            # Page layouts (like DashboardLayout)
├── lib/                # Utility functions and helpers
├── pages/              # Page components
│   ├── template/       # Template pages
│   │   ├── analytics/  # Analytics templates
│   │   ├── cms/        # CMS templates
│   │   ├── ecommerce/  # E-commerce templates
│   │   └── ...         # Other template categories
└── ...
```

## Template Organization

Each template category (e.g., CMS, E-commerce) is organized in its own directory with the following structure:

- `index.tsx`: Main page for the category
- Subdirectories or files for specific features within that category

For example, the CMS template includes:
- `cms/index.tsx`: Dashboard overview
- `cms/pages.tsx`: Pages management
- `cms/posts.tsx`: Posts management
- `cms/media.tsx`: Media management

## Connecting to Real Data

Each template is designed to be easily connected to real data sources. Here's how to replace the mock data:

### Using API Endpoints

1. Create a data service in `src/services/[feature].ts`:

```typescript
// Example: src/services/pages.service.ts
import { api } from '@/lib/api';

export const pagesService = {
  getPages: async () => {
    return api.get('/pages');
  },
  createPage: async (pageData) => {
    return api.post('/pages', pageData);
  },
  // Add other methods as needed
};
```

2. Use React Query to fetch and manage data in your components:

```typescript
import { useQuery, useMutation } from '@tanstack/react-query';
import { pagesService } from '@/services/pages.service';

// In your component:
const { data: pages, isLoading } = useQuery({
  queryKey: ['pages'],
  queryFn: pagesService.getPages
});

// For mutations:
const createPageMutation = useMutation({
  mutationFn: pagesService.createPage,
  onSuccess: () => {
    // Invalidate queries or show success message
  }
});
```

### Database Integration

For Supabase or other database connections:

1. Set up your database client in `src/lib/db.ts`
2. Create data access functions for each feature
3. Replace the mock data with real data fetching functions

## Creating New Templates

To create a new template category:

1. Create a new directory in `src/pages/template/`
2. Create an `index.tsx` file for the main dashboard
3. Add additional pages as needed
4. Update the routes in `App.tsx`
5. Add navigation links in the sidebar component

Example for a new "Project Management" template:

```
src/pages/template/project-management/
├── index.tsx          # Dashboard overview
├── projects.tsx       # Projects list/management
├── tasks.tsx          # Tasks management
└── team.tsx           # Team management
```

## Mobile Responsiveness

The templates use the `useIsMobile` hook to adapt the UI for mobile devices. To ensure your new templates are mobile-friendly:

1. Import the `useIsMobile` hook:
```typescript
import { useIsMobile } from "@/hooks/use-mobile";
```

2. Conditionally render elements based on screen size:
```typescript
const isMobile = useIsMobile();

// In your JSX:
{!isMobile && <SomeComponent />}
```

3. Use responsive utility classes from Tailwind:
```html
<div className="flex flex-col sm:flex-row">...</div>
```
