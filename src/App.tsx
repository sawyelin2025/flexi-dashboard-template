
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { DashboardLayout } from "@/layouts/dashboard-layout";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";
import Dashboard from "@/pages/template/dashboard";
import Analytics from "@/pages/template/analytics";
import Ecommerce from "@/pages/template/ecommerce";
import EcommerceProducts from "@/pages/template/ecommerce/products";
import EcommerceOrders from "@/pages/template/ecommerce/orders";
import EcommerceCustomers from "@/pages/template/ecommerce/customers";
import Cms from "@/pages/template/cms";
import CmsPages from "@/pages/template/cms/pages";
import CmsPosts from "@/pages/template/cms/posts";
import CmsMedia from "@/pages/template/cms/media";
import Users from "@/pages/template/users";
import Calendar from "@/pages/template/calendar";
import Inbox from "@/pages/template/inbox";
import Billing from "@/pages/template/billing";
import Settings from "@/pages/template/settings";
import ProjectManagement from "@/pages/template/project-management";

// Frontend templates
import EcommerceFrontend from "@/pages/template/frontend/ecommerce";
import ProductDetail from "@/pages/template/frontend/ecommerce/product-detail";
import CMSFrontend from "@/pages/template/frontend/cms";
import ArticleDetail from "@/pages/template/frontend/cms/article-detail";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          
          {/* Admin Panel Template Routes */}
          <Route path="/template" element={<DashboardLayout />}>
            <Route index element={<Navigate to="/template/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="analytics" element={<Analytics />} />
            
            <Route path="ecommerce" element={<Ecommerce />} />
            <Route path="ecommerce/products" element={<EcommerceProducts />} />
            <Route path="ecommerce/orders" element={<EcommerceOrders />} />
            <Route path="ecommerce/customers" element={<EcommerceCustomers />} />
            
            <Route path="cms" element={<Cms />} />
            <Route path="cms/pages" element={<CmsPages />} />
            <Route path="cms/posts" element={<CmsPosts />} />
            <Route path="cms/media" element={<CmsMedia />} />
            
            <Route path="project-management" element={<ProjectManagement />} />
            
            <Route path="users" element={<Users />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="inbox" element={<Inbox />} />
            <Route path="billing" element={<Billing />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          
          {/* Frontend Template Routes */}
          <Route path="/template/frontend">
            {/* Ecommerce Frontend */}
            <Route path="ecommerce" element={<EcommerceFrontend />} />
            <Route path="ecommerce/products/:id" element={<ProductDetail />} />
            
            {/* CMS Frontend */}
            <Route path="cms" element={<CMSFrontend />} />
            <Route path="cms/article/:id" element={<ArticleDetail />} />
          </Route>
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
